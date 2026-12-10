# EmDia

Aplicativo de autocuidado desenvolvido em React Native com Expo para registrar o consumo diário de água e os remédios do dia, seguindo a proposta *"um cuidado de cada vez"*.

> **Aviso:** Os dados usados no aplicativo são fictícios. O EmDia não recomenda remédios, doses nem metas; apenas registra o que a pessoa informa.

## Funcionalidades

- **Início:** exibe a saudação do dia com a data atual, o cartão de consumo de água (`Água de hoje` com barra de progresso e quanto falta para a meta), o próximo remédio pendente com ação rápida de marcação e o botão para reiniciar o dia com confirmação.
- **Água:** mostra o total consumido no dia em destaque, a meta diária (`2.000 ml`), o percentual atingido (com destaque ao completar 100%), atalhos rápidos (`+200 ml`, `+300 ml` e `+500 ml`) e o histórico de registros de hoje ordenado do mais recente ao mais antigo.
- **Remédios:** apresenta o resumo diário (`Hoje · X de Y tomados`), lista ordenada por horário diferenciando itens pendentes e tomados, além do botão para abrir o modal de cadastro de novos remédios (nome, dose/quantidade e horário `HH:MM`).
- **Persistência offline:** os registros de água e remédios são salvos localmente no dispositivo com `AsyncStorage`, permitindo o uso sem conexão com a internet.

## Tecnologias e versão do Expo SDK

- **Expo SDK:** 58 (`expo ~58.1.1`)
- **React Native:** `0.88.1` (`react 19.3.0`)
- **Linguagem:** TypeScript
- **Navegação:** Expo Router (abas inferiores e modal)
- **Ícones:** `lucide-react-native` com `react-native-svg`
- **Tipografia:** `@expo-google-fonts/inter`
- **Persistência local:** `@react-native-async-storage/async-storage`

## Estrutura do projeto

```text
src/
  app/
    _layout.tsx          # Stack raiz, fontes Inter e EmDiaProvider
    add-medicine.tsx     # Modal de cadastro de remédio
    (tabs)/
      _layout.tsx        # Barra inferior com as abas Início, Água e Remédios
      index.tsx          # Tela Início
      agua.tsx           # Tela Água
      remedios.tsx       # Tela Remédios
  components/
    MedicineItem.tsx     # Card de remédio (Pendente / Tomado)
    PrimaryButton.tsx    # Botão principal reutilizável
    WaterCard.tsx        # Cartão de resumo de água
    WaterLogItem.tsx     # Item do histórico de água
  context/
    EmDiaContext.tsx     # Estado compartilhado e persistência com AsyncStorage
  theme/
    theme.ts             # Cores, espaçamentos, bordas e fontes
  types/
    emdia.ts             # Tipagens TypeScript (WaterLog, Medicine, NewMedicineInput)
```

## Como rodar o projeto

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor do Expo:
   ```bash
   npx expo start
   ```
3. Abra no **Expo Go** (compatível com **SDK 58**) no celular ou em um emulador Android/iOS.

## Integrantes

- Samir Bezerra (`Smichi0`)
- Diogo Neto (`Diogo-Neto`)
- Wesley Moreira (`Wesley633-dev`)
- Gerardo Gomes (`Gerardogomes`)
- Thalys (`thalys1207`)
