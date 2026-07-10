## Controle de Gastos Residenciais

Sistema simples de controle de gastos residenciais, com cadastro de pessoas,
cadastro de transações (receitas/despesas) e consulta de totais.

O projeto é dividido em duas pastas:

```
desafio-gastos/
├── GastosApi/         -> Back-end em .NET 8 (C#)
└── gastos-frontend/   -> Front-end em React + TypeScript
```

## Tecnologias usadas

- **Back-end:** .NET 8, Entity Framework Core, SQLite (para persistir os dados em arquivo).
- **Front-end:** React + TypeScript, usando Vite.

## Regras de negócio implementadas

- Cadastro, listagem e remoção de pessoas.
- Ao remover uma pessoa, todas as transações dela são removidas junto (delete em cascata).
- Cadastro e listagem de transações (receita ou despesa).
- Pessoas menores de 18 anos só podem ter **despesas** cadastradas, nunca receitas.
- Toda transação precisa ter um valor maior que zero e estar ligada a uma pessoa existente.
- Tela de totais: mostra o total de receitas, despesas e saldo de cada pessoa,
  além do total geral somando todo mundo.

## Como rodar o projeto

### 1) Back-end (GastosApi)

```bash
cd GastosApi
dotnet restore
dotnet tool install --global dotnet-ef   # só na primeira vez
dotnet ef migrations add InitialCreate
dotnet run
```

A API sobe em `http://localhost:5191` (o Swagger fica em `/swagger`).
Mais detalhes em [`GastosApi/README.md`](./GastosApi/README.md).

### 2) Front-end (gastos-frontend)

Em outro terminal:

```bash
cd gastos-frontend
npm install
npm run dev
```

O front-end sobe em `http://localhost:5173` e já está configurado para
conversar com a API em `http://localhost:5191`.
Mais detalhes em [`gastos-frontend/README.md`](./gastos-frontend/README.md).

> **Importante:** o back-end precisa estar rodando antes de abrir o front-end,
> senão as telas não conseguem carregar os dados.

## Estrutura de pastas

```
GastosApi/
├── Models/
│   ├── Person.cs
│   ├── Transaction.cs
│   ├── TransactionType.cs
│   └── Dtos/
│       ├── CreatePersonDto.cs
│       ├── CreateTransactionDto.cs
│       ├── PersonSummaryDto.cs
│       └── GeneralSummaryDto.cs
├── Data/
│   └── AppDbContext.cs
├── Controllers/
│   ├── PeopleController.cs
│   ├── TransactionsController.cs
│   └── SummaryController.cs
├── Program.cs
└── appsettings.json

gastos-frontend/
├── src/
│   ├── components/
│   │   ├── PersonForm.tsx
│   │   ├── PeopleList.tsx
│   │   ├── TransactionForm.tsx
│   │   ├── TransactionList.tsx
│   │   └── Summary.tsx
│   ├── api.ts
│   ├── types.ts
│   ├── App.tsx
│   └── main.tsx
└── package.json
```
