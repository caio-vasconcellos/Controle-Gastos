using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GastosApi.Data;
using GastosApi.Models;
using GastosApi.Models.Dtos;

namespace GastosApi.Controllers
{
    // Esse controller monta o RESUMO financeiro: quanto cada pessoa
    // recebeu, gastou e qual o saldo dela, além do total geral.
    [ApiController]
    [Route("api/[controller]")] // vira a rota: /api/summary
    public class SummaryController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SummaryController(AppDbContext context)
        {
            _context = context;
        }

        // GET /api/summary
        [HttpGet]
        public async Task<ActionResult<GeneralSummaryDto>> GetSummary()
        {
            // Busco todas as pessoas já trazendo as transações de cada uma junto,
            // pra não precisar ficar consultando o banco de novo dentro do loop.
            var people = await _context.People
                .Include(p => p.Transactions)
                .ToListAsync();

            var result = new GeneralSummaryDto();

            // Percorro pessoa por pessoa calculando o resumo dela.
            foreach (var person in people)
            {
                var transactions = person.Transactions ?? new List<Transaction>();

                decimal totalIncome = 0;
                decimal totalExpense = 0;

                // Vou somando manualmente, transação por transação,
                // pra ficar bem claro o que está acontecendo.
                foreach (var transaction in transactions)
                {
                    if (transaction.Type == TransactionType.Receita)
                    {
                        totalIncome += transaction.Amount;
                    }
                    else if (transaction.Type == TransactionType.Despesa)
                    {
                        totalExpense += transaction.Amount;
                    }
                }

                decimal balance = totalIncome - totalExpense;

                result.People.Add(new PersonSummaryDto
                {
                    PersonId = person.Id,
                    Name = person.Name,
                    Age = person.Age,
                    TotalIncome = totalIncome,
                    TotalExpense = totalExpense,
                    Balance = balance
                });

                // Vou somando ao total geral enquanto passo por cada pessoa.
                result.TotalIncome += totalIncome;
                result.TotalExpense += totalExpense;
            }

            // O saldo geral é sempre receita total - despesa total.
            result.Balance = result.TotalIncome - result.TotalExpense;

            return Ok(result);
        }
    }
}
