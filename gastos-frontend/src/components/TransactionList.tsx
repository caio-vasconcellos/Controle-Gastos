import { TransactionType, type Transaction, type Person } from "../types";

// Mostra a lista de transações numa tabela.
// Recebo também a lista de pessoas só para conseguir mostrar o NOME
// da pessoa ao invés do id (que é um Guid difícil de ler).
interface TransactionListProps {
  transactions: Transaction[];
  people: Person[];
}

export default function TransactionList({
  transactions,
  people,
}: TransactionListProps) {
  if (transactions.length === 0) {
    return <p className="vazio">Nenhuma transação cadastrada ainda.</p>;
  }

  // Função pequena só pra achar o nome da pessoa a partir do id dela.
  function getPersonName(personId: string): string {
    const person = people.find((p) => p.id === personId);
    return person ? person.name : "(pessoa não encontrada)";
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Descrição</th>
          <th>Pessoa</th>
          <th>Tipo</th>
          <th>Valor</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((transaction) => (
          <tr key={transaction.id}>
            <td>{transaction.description}</td>
            <td>{getPersonName(transaction.personId)}</td>
            <td>
              {transaction.type === TransactionType.Receita ? (
                <span className="badge badge-receita">Receita</span>
              ) : (
                <span className="badge badge-despesa">Despesa</span>
              )}
            </td>
            <td>
              {transaction.amount.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
