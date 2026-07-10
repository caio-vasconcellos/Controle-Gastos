import type { GeneralSummary } from "../types";

// Formata um número como dinheiro em Real (R$).
function formatMoney(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Mostra a tabela de totais: uma linha por pessoa + uma linha final
// com o total geral somando todo mundo.
interface SummaryProps {
  summary: GeneralSummary | null;
}

export default function Summary({ summary }: SummaryProps) {
  if (!summary) {
    return <p className="vazio">Carregando resumo...</p>;
  }

  if (summary.people.length === 0) {
    return <p className="vazio">Ainda não há pessoas cadastradas.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Pessoa</th>
          <th>Receitas</th>
          <th>Despesas</th>
          <th>Saldo</th>
        </tr>
      </thead>
      <tbody>
        {summary.people.map((person) => (
          <tr key={person.personId}>
            <td>
              {person.name} ({person.age} anos)
            </td>
            <td>{formatMoney(person.totalIncome)}</td>
            <td>{formatMoney(person.totalExpense)}</td>
            <td className={person.balance >= 0 ? "valor-positivo" : "valor-negativo"}>
              {formatMoney(person.balance)}
            </td>
          </tr>
        ))}

        {/* Linha final com o total geral, somando todas as pessoas. */}
        <tr className="total-geral">
          <td>Total geral</td>
          <td>{formatMoney(summary.totalIncome)}</td>
          <td>{formatMoney(summary.totalExpense)}</td>
          <td className={summary.balance >= 0 ? "valor-positivo" : "valor-negativo"}>
            {formatMoney(summary.balance)}
          </td>
        </tr>
      </tbody>
    </table>
  );
}
