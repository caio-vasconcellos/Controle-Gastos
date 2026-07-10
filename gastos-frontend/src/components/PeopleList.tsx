import type { Person } from "../types";

// Esse componente só recebe a lista de pessoas e mostra numa tabela,
// com um botão de remover em cada linha.
interface PeopleListProps {
  people: Person[];
  onDelete: (id: string) => void;
}

export default function PeopleList({ people, onDelete }: PeopleListProps) {
  if (people.length === 0) {
    return <p className="vazio">Nenhuma pessoa cadastrada ainda.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Nome</th>
          <th>Idade</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {people.map((person) => (
          <tr key={person.id}>
            <td>{person.name}</td>
            <td>{person.age}</td>
            <td>
              <button
                className="btn-danger"
                onClick={() => onDelete(person.id)}
              >
                Remover
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
