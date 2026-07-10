import { useState } from "react";

// Esse componente é só o formulário de cadastro de pessoa.
// Ele não sabe nada sobre a API, quem chama a API é o componente pai (App.tsx),
// através da função "onCreate" que é passada por prop.
interface PersonFormProps {
  onCreate: (name: string, age: number) => Promise<void>;
}

export default function PersonForm({ onCreate }: PersonFormProps) {
  // Guardo os valores dos campos do formulário aqui.
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  // Essa função roda quando o usuário clica em "Cadastrar".
  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault(); // evita que a página recarregue

    // Chamo a função que veio do componente pai, passando os dados digitados.
    await onCreate(name, Number(age));

    // Depois de cadastrar, limpo os campos do formulário.
    setName("");
    setAge("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="person-name">Nome</label>
        <input
          id="person-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Ex: Maria"
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="person-age">Idade</label>
        <input
          id="person-age"
          type="number"
          min={0}
          max={150}
          value={age}
          onChange={(event) => setAge(event.target.value)}
          placeholder="Ex: 25"
          required
        />
      </div>

      <button type="submit">Cadastrar pessoa</button>
    </form>
  );
}
