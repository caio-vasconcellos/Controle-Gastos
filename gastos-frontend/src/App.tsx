import { useEffect, useState } from "react";
import type { Person, Transaction, GeneralSummary } from "./types";
import { TransactionType } from "./types";
import {
  getPeople,
  createPerson,
  deletePerson,
  getTransactions,
  createTransaction,
  getSummary,
} from "./api";

import PersonForm from "./components/PersonForm";
import PeopleList from "./components/PeopleList";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Summary from "./components/Summary";

// As 3 telas (abas) que a aplicação tem.
type Aba = "pessoas" | "transacoes" | "totais";

export default function App() {
  // Guardo em qual aba o usuário está.
  const [abaAtiva, setAbaAtiva] = useState<Aba>("pessoas");

  // Guardo os dados vindos da API.
  const [people, setPeople] = useState<Person[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<GeneralSummary | null>(null);

  // Guardo uma mensagem de erro, caso alguma chamada à API falhe.
  const [erro, setErro] = useState<string | null>(null);

  // Essa função recarrega TODOS os dados da API.
  // Chamo ela sempre que algo muda (cadastro, remoção, etc.), pra manter
  // a tela sempre atualizada com o que está no banco de dados.
  async function carregarTudo() {
    try {
      const [peopleData, transactionsData, summaryData] = await Promise.all([
        getPeople(),
        getTransactions(),
        getSummary(),
      ]);

      setPeople(peopleData);
      setTransactions(transactionsData);
      setSummary(summaryData);
      setErro(null);
    } catch (error) {
      setErro(
        "Não foi possível conectar com a API. Verifique se o back-end está rodando."
      );
    }
  }

  // Assim que a aplicação abre, já busco os dados uma vez.
  useEffect(() => {
    carregarTudo();
  }, []);

  // ---------- Ações que mexem em dados (cadastrar/remover) ----------

  async function handleCreatePerson(name: string, age: number) {
    try {
      await createPerson(name, age);
      await carregarTudo();
    } catch (error) {
      setErro(error instanceof Error ? error.message : "Erro desconhecido.");
    }
  }

  async function handleDeletePerson(id: string) {
    const confirmou = window.confirm(
      "Tem certeza? Isso também vai apagar todas as transações dessa pessoa."
    );

    if (!confirmou) {
      return;
    }

    try {
      await deletePerson(id);
      await carregarTudo();
    } catch (error) {
      setErro(error instanceof Error ? error.message : "Erro desconhecido.");
    }
  }

  async function handleCreateTransaction(
    description: string,
    amount: number,
    type: TransactionType,
    personId: string
  ) {
    try {
      await createTransaction(description, amount, type, personId);
      await carregarTudo();
    } catch (error) {
      setErro(error instanceof Error ? error.message : "Erro desconhecido.");
    }
  }

  return (
    <div className="container">
      <header>
        <h1>Controle de Gastos</h1>
        <p>Cadastro de pessoas, transações e consulta de totais.</p>
      </header>

      {erro && <div className="erro">{erro}</div>}

      {/* Abas para trocar de tela */}
      <div className="tabs">
        <button
          className={`tab-button ${abaAtiva === "pessoas" ? "active" : ""}`}
          onClick={() => setAbaAtiva("pessoas")}
        >
          Pessoas
        </button>
        <button
          className={`tab-button ${abaAtiva === "transacoes" ? "active" : ""}`}
          onClick={() => setAbaAtiva("transacoes")}
        >
          Transações
        </button>
        <button
          className={`tab-button ${abaAtiva === "totais" ? "active" : ""}`}
          onClick={() => setAbaAtiva("totais")}
        >
          Totais
        </button>
      </div>

      {/* Aba: Pessoas */}
      {abaAtiva === "pessoas" && (
        <>
          <div className="card">
            <h2>Cadastrar pessoa</h2>
            <PersonForm onCreate={handleCreatePerson} />
          </div>

          <div className="card">
            <h2>Pessoas cadastradas</h2>
            <PeopleList people={people} onDelete={handleDeletePerson} />
          </div>
        </>
      )}

      {/* Aba: Transações */}
      {abaAtiva === "transacoes" && (
        <>
          <div className="card">
            <h2>Cadastrar transação</h2>
            {people.length === 0 ? (
              <p className="vazio">
                Cadastre uma pessoa primeiro na aba "Pessoas".
              </p>
            ) : (
              <TransactionForm
                people={people}
                onCreate={handleCreateTransaction}
              />
            )}
          </div>

          <div className="card">
            <h2>Transações cadastradas</h2>
            <TransactionList transactions={transactions} people={people} />
          </div>
        </>
      )}

      {/* Aba: Totais */}
      {abaAtiva === "totais" && (
        <div className="card">
          <h2>Resumo (receitas, despesas e saldo)</h2>
          <Summary summary={summary} />
        </div>
      )}
    </div>
  );
}
