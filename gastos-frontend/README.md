# Gastos Frontend

Front-end feito em React + TypeScript (usando Vite) para consumir a
GastosApi (back-end em .NET).

## Telas

- **Pessoas**: cadastrar, listar e remover pessoas.
- **Transações**: cadastrar e listar transações (receitas e despesas).
- **Totais**: ver o resumo de receitas, despesas e saldo de cada pessoa,
  além do total geral.

## Como rodar

Pré-requisito: ter o [Node.js](https://nodejs.org/) instalado (versão 18 ou mais recente).

1. Instalar as dependências:
   ```bash
   npm install
   ```

2. Rodar o projeto:
   ```bash
   npm run dev
   ```

3. Abrir `http://localhost:5173` no navegador.

**Importante:** o back-end (GastosApi) precisa estar rodando em
`http://localhost:5191` para o front-end conseguir buscar os dados.
Se a porta do back-end na sua máquina for diferente, é só ajustar a
constante `API_URL` no arquivo `src/api.ts`.
