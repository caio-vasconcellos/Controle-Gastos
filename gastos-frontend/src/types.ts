// Aqui eu defino os "formatos" dos dados que a API devolve/espera.
// Isso ajuda o TypeScript a me avisar se eu usar algum campo errado.

// Uma pessoa cadastrada.
export interface Person {
  id: string;
  name: string;
  age: number;
}

// O tipo da transação. No back-end isso é um enum (Receita = 1, Despesa = 2),
// então aqui eu uso os mesmos números.
export enum TransactionType {
  Receita = 1,
  Despesa = 2,
}

// Uma transação cadastrada.
export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  personId: string;
}

// Resumo financeiro de uma pessoa (usado na tela de Totais).
export interface PersonSummary {
  personId: string;
  name: string;
  age: number;
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

// Resumo geral: lista de pessoas + os totais somando todo mundo.
export interface GeneralSummary {
  people: PersonSummary[];
  totalIncome: number;
  totalExpense: number;
  balance: number;
}
