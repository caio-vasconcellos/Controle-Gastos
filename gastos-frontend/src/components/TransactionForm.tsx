import { useState } from "react";
import { TransactionType, type Person } from "../types";

// Formulário de cadastro de transação.
// Precisa da lista de pessoas para montar o campo de seleção "Pessoa".
interface TransactionFormProps {
  people: Person[];
  onCreate: (
    description: string,
    amount: number,
    type: TransactionType,
    personId: string
  ) => Promise<void>;
}

export default function TransactionForm({
  people,
  onCreate,
}: TransactionFormProps) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TransactionType>(TransactionType.Despesa);
  const [personId, setPersonId] = useState("");

  // Descubro se a pessoa escolhida é menor de idade, só para dar um
  // aviso na tela (a regra "de verdade" quem garante é o back-end).
  const pessoaSelecionada = people.find((p) => p.id === personId);
  const pessoaEhMenorDeIdade = pessoaSelecionada
    ? pessoaSelecionada.age < 18
    : false;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (!personId) {
      return;
    }

    await onCreate(description, Number(amount), Number(type), personId);

    // Limpo o formulário depois de cadastrar.
    setDescription("");
    setAmount("");
    setType(TransactionType.Despesa);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="transaction-person">Pessoa</label>
        <select
          id="transaction-person"
          value={personId}
          onChange={(event) => setPersonId(event.target.value)}
          required
        >
          <option value="">Selecione...</option>
          {people.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name} ({person.age} anos)
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="transaction-description">Descrição</label>
        <input
          id="transaction-description"
          type="text"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Ex: Salário, Conta de luz..."
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="transaction-amount">Valor (R$)</label>
        <input
          id="transaction-amount"
          type="number"
          min={0.01}
          step={0.01}
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          placeholder="Ex: 150.00"
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="transaction-type">Tipo</label>
        <select
          id="transaction-type"
          value={type}
          onChange={(event) => setType(Number(event.target.value))}
        >
          {/* Se a pessoa selecionada for menor de idade, nem mostro
              a opção de Receita, pra evitar que ela tente cadastrar
              algo que o back-end vai recusar de qualquer forma. */}
          {!pessoaEhMenorDeIdade && (
            <option value={TransactionType.Receita}>Receita</option>
          )}
          <option value={TransactionType.Despesa}>Despesa</option>
        </select>
      </div>

      <button type="submit">Cadastrar transação</button>

      {pessoaEhMenorDeIdade && (
        <p style={{ width: "100%", fontSize: 13, color: "#888", margin: 0 }}>
          Essa pessoa é menor de idade, então só pode ter despesas cadastradas.
        </p>
      )}
    </form>
  );
}
