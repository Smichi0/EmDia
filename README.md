# EmDia

Aplicativo de autocuidado em React Native (Expo) para registrar o consumo diário de água e os remédios do dia.

> **Aviso:** Dados fictícios. O EmDia não recomenda remédios, doses nem metas; apenas registra o que você informa.

## Versão do Expo SDK

- **Expo SDK:** 58 (`expo ~58.1.1`)
- **React Native:** `0.88.1`
- **Navegação:** Expo Router (barra inferior com 3 abas)
- **Ícones:** `lucide-react-native` + `react-native-svg`
- **Persistência local:** `@react-native-async-storage/async-storage`

## Até onde foi feito (Base + Início + Água + Remédios)

- [x] Configuração inicial do projeto no Expo SDK 58 e instalação das bibliotecas (`lucide-react-native`, `react-native-svg`, `@react-native-async-storage/async-storage`, `@expo-google-fonts/inter`)
- [x] Tema centralizado em `src/theme/theme.ts` (cores, espaçamentos, bordas e tipografia `Inter`)
- [x] Tipos e contexto compartilhado (`src/types/emdia.ts` e `src/context/EmDiaContext.tsx`) com os dados iniciais de teste do guia
- [x] Navegação por abas em `src/app/(tabs)/_layout.tsx` (`Início`, `Água` e `Remédios`) seguindo o visual do Figma
- [x] Componentes base reutilizáveis: `PrimaryButton`, `WaterCard`, `MedicineItem` e `WaterLogItem`
- [x] **Tela Início** (`src/app/(tabs)/index.tsx`) funcional com cabeçalho (`EmDia`, data, saudação `Olá, Marina`), cartão `Água de hoje`, seção `Próximo remédio` e rodapé
- [x] **Tela Água** (`src/app/(tabs)/agua.tsx`) com cabeçalho, resumo numérico do dia (`total`, `meta`, `percentual`), botões de atalho (`+200 ml`, `+300 ml`, `+500 ml`) e **Histórico de hoje** com `FlatList`, contador de registros e estado vazio
- [x] **Tela Remédios** (`src/app/(tabs)/remedios.tsx`) funcional com resumo (`Hoje · X de Y tomados`), `FlatList` ordenada por horário, marcação como tomado, estado vazio, botão `Adicionar remédio` e aviso legal
- [x] **Modal de cadastro de remédio** (`src/app/add-medicine.tsx`) registrado no `Stack` raiz (`src/app/_layout.tsx`) com campos de nome, dose e horário (`HH:MM`), validação e integração com `addMedicine()` do `EmDiaContext`
- [x] **Acabamento e acessibilidade**: botão/fluxo **Reiniciar dia** na tela Início com confirmação via `Alert.alert` chamando `resetDay()`, feedback visual de conclusão para meta diária de água (100%) e todos os remédios tomados, além da revisão de `accessibilityRole`, `accessibilityLabel`, `accessibilityHint` e estados vazios

## O que falta fazer (Divisão para 5 integrantes)

1. **Integrante 1 (Concluído):** Base do projeto, tema, navegação por abas, componentes iniciais e tela **Início**.
2. **Integrante 2 (Concluído):** Tela **Água** (`src/app/(tabs)/agua.tsx`) — total do dia em destaque, meta, percentual e botões de atalho (`+200 ml`, `+300 ml`, `+500 ml`).
3. **Integrante 3 (Concluído):** Componente `WaterLogItem` (`src/components/WaterLogItem.tsx`) + **Histórico de hoje** com `FlatList` (do mais recente ao mais antigo), contador de registros e estado vazio na tela Água (`src/app/(tabs)/agua.tsx`).
4. **Integrante 4 (Concluído):** Tela **Remédios** (`src/app/(tabs)/remedios.tsx`) ordenada por horário, resumo (`Hoje · X de Y tomados`), botão `Adicionar remédio`, rota modal registrada em `src/app/_layout.tsx` e modal de cadastro (`src/app/add-medicine.tsx`).
5. **Integrante 5 (Concluído):** Botão/fluxo de **Reiniciar dia** na tela Início com confirmação (`Alert.alert` chamando `resetDay()` do `EmDiaContext`), feedback visual quando a meta de água (100%) e os remédios do dia forem concluídos, revisão de acessibilidade (`accessibilityRole`, `accessibilityLabel`, `accessibilityHint`) e estados vazios, e atualização do `README.md`.

## Como executar

```bash
npm install
npx expo start
```

Abra no **Expo Go** (compatível com SDK 58) ou em um emulador Android/iOS.

## Integrantes

- Integrante 1
- Integrante 2
- Integrante 3
- Integrante 4
- Integrante 5: Thalys (`thalys1207`)
