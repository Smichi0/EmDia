export interface WaterLog {
  id: string;
  amountMl: number;
  time: string;
}

export interface Medicine {
  id: string;
  name: string;
  dosage: string;
  time: string;
  taken: boolean;
}

export interface NewMedicineInput {
  name: string;
  dosage: string;
  time: string;
}
