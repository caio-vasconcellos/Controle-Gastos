// Esse arquivo concentra todas as chamadas para o back-end (a API em .NET).
// Assim, se um dia o endereço da API mudar, só preciso mexer aqui.

import type {
  Person,
  Transaction,
  GeneralSummary,
  TransactionType,
} from "./types";

// Endereço base da API. Se você rodar o back-end em outra porta,
// é só trocar aqui.
const API_URL = "http://localhost:5191/api";

// ---------- PESSOAS ----------

// Busca a lista de todas as pessoas cadastradas.
export async function getPeople(): Promise<Person[]> {
  const response = await fetch(`${API_URL}/people`);

  if (!response.ok) {
    throw new Error("Não foi possível carregar as pessoas.");
  }

  return response.json();
}

// Cadastra uma pessoa nova.
export async function createPerson(
  name: string,
  age: number
): Promise<Person> {
  const response = await fetch(`${API_URL}/people`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, age }),
  });

  if (!response.ok) {
    // O back-end manda uma mensagem de erro explicando o motivo.
    const mensagem = await response.text();
    throw new Error(mensagem || "Não foi possível cadastrar a pessoa.");
  }

  return response.json();
}

// Remove uma pessoa (e, junto, todas as transações dela).
export async function deletePerson(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/people/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const mensagem = await response.text();
    throw new Error(mensagem || "Não foi possível remover a pessoa.");
  }
}

// ---------- TRANSAÇÕES ----------

// Busca a lista de todas as transações cadastradas.
export async function getTransactions(): Promise<Transaction[]> {
  const response = await fetch(`${API_URL}/transactions`);

  if (!response.ok) {
    throw new Error("Não foi possível carregar as transações.");
  }

  return response.json();
}

// Cadastra uma transação nova.
export async function createTransaction(
  description: string,
  amount: number,
  type: TransactionType,
  personId: string
): Promise<Transaction> {
  const response = await fetch(`${API_URL}/transactions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description, amount, type, personId }),
  });

  if (!response.ok) {
    const mensagem = await response.text();
    throw new Error(mensagem || "Não foi possível cadastrar a transação.");
  }

  return response.json();
}

// ---------- RESUMO / TOTAIS ----------

// Busca o resumo geral (totais por pessoa + total geral).
export async function getSummary(): Promise<GeneralSummary> {
  const response = await fetch(`${API_URL}/summary`);

  if (!response.ok) {
    throw new Error("Não foi possível carregar o resumo.");
  }

  return response.json();
}
