# GastosApi

API feita em .NET 8 (C#) para controle de gastos residenciais.

Permite:
- Cadastrar, listar e deletar pessoas;
- Cadastrar e listar transações (receitas e despesas);
- Consultar o resumo (totais) de receitas, despesas e saldo de cada pessoa e o total geral.

## Regras de negócio implementadas

- Ao deletar uma pessoa, todas as transações dela são apagadas junto (delete em cascata).
- Pessoas menores de 18 anos só podem ter DESPESAS cadastradas, nunca receitas.
- Toda transação precisa ter um valor maior que zero.
- Toda transação precisa estar ligada a uma pessoa que exista no cadastro.

## Como rodar o projeto

Pré-requisitos: ter o [.NET 8 SDK](https://dotnet.microsoft.com/download) instalado.

1. Restaurar os pacotes:
   ```bash
   dotnet restore
   ```

2. Instalar a ferramenta do Entity Framework (se ainda não tiver):
   ```bash
   dotnet tool install --global dotnet-ef
   ```

3. Criar a primeira migration (isso gera os arquivos que descrevem as tabelas do banco):
   ```bash
   dotnet ef migrations add InitialCreate
   ```

4. Rodar o projeto (o próprio Program.cs já aplica a migration e cria o banco automaticamente):
   ```bash
   dotnet run
   ```

5. Abrir o navegador em `https://localhost:7227/swagger` (ou a porta que aparecer no terminal)
   para testar os endpoints pelo Swagger.

O banco de dados usado é o **SQLite**, e ele é salvo em um arquivo `gastos.db` na
raiz do projeto. Como é um arquivo, os dados continuam salvos mesmo depois de
fechar a aplicação.

## Endpoints principais

- `GET /api/people` - lista todas as pessoas
- `POST /api/people` - cadastra uma pessoa
- `DELETE /api/people/{id}` - remove uma pessoa (e as transações dela)
- `GET /api/transactions` - lista todas as transações
- `POST /api/transactions` - cadastra uma transação
- `GET /api/summary` - retorna o resumo de receitas, despesas e saldo de cada pessoa e o total geral
