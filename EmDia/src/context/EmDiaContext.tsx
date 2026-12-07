import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import type { Medicine, NewMedicineInput, WaterLog } from '@/types/emdia';

const STORAGE_KEY = '@emdia/daily_state_v1';
export const WATER_GOAL_ML = 2000;

const INITIAL_WATER_LOGS: WaterLog[] = [
  { id: 'w-1', amountMl: 500, time: '12:00' },
  { id: 'w-2', amountMl: 200, time: '11:00' },
  { id: 'w-3', amountMl: 300, time: '09:00' },
  { id: 'w-4', amountMl: 200, time: '07:00' },
];

const INITIAL_MEDICINES: Medicine[] = [
  {
    id: 'm-1',
    name: 'Vitamina D',
    dosage: '1.000 UI · 1 cápsula',
    time: '08:00',
    taken: true,
  },
  {
    id: 'm-2',
    name: 'Losartana',
    dosage: '50 mg · 1 comprimido',
    time: '14:00',
    taken: false,
  },
  {
    id: 'm-3',
    name: 'Metformina',
    dosage: '500 mg · 1 comprimido',
    time: '20:00',
    taken: false,
  },
];

interface PersistedState {
  waterLogs: WaterLog[];
  medicines: Medicine[];
}

interface EmDiaContextValue {
  isReady: boolean;
  waterGoalMl: number;
  waterLogs: WaterLog[];
  waterTotalMl: number;
  waterPercentage: number;
  waterRemainingMl: number;
  medicines: Medicine[];
  nextMedicine: Medicine | null;
  takenMedicinesCount: number;
  addWater: (amountMl: number) => void;
  markMedicineTaken: (id: string) => void;
  addMedicine: (input: NewMedicineInput) => void;
  resetDay: () => void;
}

const EmDiaContext = createContext<EmDiaContextValue | null>(null);

function getCurrentTimeHHMM(): string {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

function sortMedicinesByTime(list: Medicine[]): Medicine[] {
  return [...list].sort((a, b) => a.time.localeCompare(b.time));
}

export function formatMl(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function EmDiaProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [waterLogs, setWaterLogs] = useState<WaterLog[]>(INITIAL_WATER_LOGS);
  const [medicines, setMedicines] = useState<Medicine[]>(() =>
    sortMedicinesByTime(INITIAL_MEDICINES)
  );

  useEffect(() => {
    let mounted = true;

    async function loadState() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw && mounted) {
          const parsed = JSON.parse(raw) as Partial<PersistedState>;
          if (Array.isArray(parsed.waterLogs)) {
            setWaterLogs(parsed.waterLogs);
          }
          if (Array.isArray(parsed.medicines)) {
            setMedicines(sortMedicinesByTime(parsed.medicines));
          }
        }
      } catch {
        // Fallback to initial prototype seed data when storage read fails.
      } finally {
        if (mounted) {
          setIsReady(true);
        }
      }
    }

    loadState();
    return () => {
      mounted = false;
    };
  }, []);

  const persistState = useCallback((nextWaterLogs: WaterLog[], nextMedicines: Medicine[]) => {
    const payload: PersistedState = {
      waterLogs: nextWaterLogs,
      medicines: nextMedicines,
    };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload)).catch(() => {
      // Ignore transient storage write errors so UI updates remain responsive offline.
    });
  }, []);

  const addWater = useCallback(
    (amountMl: number) => {
      const newEntry: WaterLog = {
        id: `w-${Date.now()}`,
        amountMl,
        time: getCurrentTimeHHMM(),
      };
      setWaterLogs((prev) => {
        const updated = [newEntry, ...prev];
        persistState(updated, medicines);
        return updated;
      });
    },
    [medicines, persistState]
  );

  const markMedicineTaken = useCallback(
    (id: string) => {
      setMedicines((prev) => {
        const updated = prev.map((med) => (med.id === id ? { ...med, taken: true } : med));
        persistState(waterLogs, updated);
        return updated;
      });
    },
    [persistState, waterLogs]
  );

  const addMedicine = useCallback(
    (input: NewMedicineInput) => {
      const newMed: Medicine = {
        id: `m-${Date.now()}`,
        name: input.name.trim(),
        dosage: input.dosage.trim(),
        time: input.time.trim(),
        taken: false,
      };
      setMedicines((prev) => {
        const updated = sortMedicinesByTime([...prev, newMed]);
        persistState(waterLogs, updated);
        return updated;
      });
    },
    [persistState, waterLogs]
  );

  const resetDay = useCallback(() => {
    const emptyLogs: WaterLog[] = [];
    setWaterLogs(emptyLogs);
    setMedicines((prev) => {
      const resetMeds = prev.map((med) => ({ ...med, taken: false }));
      persistState(emptyLogs, resetMeds);
      return resetMeds;
    });
  }, [persistState]);

  const waterTotalMl = useMemo(
    () => waterLogs.reduce((sum, item) => sum + item.amountMl, 0),
    [waterLogs]
  );

  const waterPercentage = useMemo(
    () => Math.min(100, Math.round((waterTotalMl / WATER_GOAL_ML) * 100)),
    [waterTotalMl]
  );

  const waterRemainingMl = useMemo(
    () => Math.max(0, WATER_GOAL_ML - waterTotalMl),
    [waterTotalMl]
  );

  const nextMedicine = useMemo(
    () => medicines.find((med) => !med.taken) ?? null,
    [medicines]
  );

  const takenMedicinesCount = useMemo(
    () => medicines.filter((med) => med.taken).length,
    [medicines]
  );

  const value = useMemo<EmDiaContextValue>(
    () => ({
      isReady,
      waterGoalMl: WATER_GOAL_ML,
      waterLogs,
      waterTotalMl,
      waterPercentage,
      waterRemainingMl,
      medicines,
      nextMedicine,
      takenMedicinesCount,
      addWater,
      markMedicineTaken,
      addMedicine,
      resetDay,
    }),
    [
      isReady,
      waterLogs,
      waterTotalMl,
      waterPercentage,
      waterRemainingMl,
      medicines,
      nextMedicine,
      takenMedicinesCount,
      addWater,
      markMedicineTaken,
      addMedicine,
      resetDay,
    ]
  );

  return <EmDiaContext.Provider value={value}>{children}</EmDiaContext.Provider>;
}

export function useEmDia(): EmDiaContextValue {
  const ctx = useContext(EmDiaContext);
  if (!ctx) {
    throw new Error('useEmDia must be used within EmDiaProvider');
  }
  return ctx;
}
