using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GastosApi.Data;
using GastosApi.Models;
using GastosApi.Models.Dtos;

namespace GastosApi.Controllers
{
    // Esse controller cuida das TRANSAÇÕES (receitas e despesas).
    [ApiController]
    [Route("api/[controller]")] // vira a rota: /api/transactions
    public class TransactionsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TransactionsController(AppDbContext context)
        {
            _context = context;
        }

        // GET /api/transactions
        // Lista todas as transações cadastradas.
        [HttpGet]
        public async Task<ActionResult<List<Transaction>>> GetAll()
        {
            var transactions = await _context.Transactions.ToListAsync();
            return Ok(transactions);
        }

        // POST /api/transactions
        // Cadastra uma transação nova (receita ou despesa) para uma pessoa.
        [HttpPost]
        public async Task<ActionResult<Transaction>> Create(CreateTransactionDto dto)
        {
            // Regra 1: o valor precisa ser maior que zero.
            if (dto.Amount <= 0)
            {
                return BadRequest("O valor da transação deve ser maior que zero.");
            }

            // Regra 2: a pessoa informada precisa existir no cadastro.
            var person = await _context.People
                .FirstOrDefaultAsync(p => p.Id == dto.PersonId);

            if (person == null)
            {
                return BadRequest("Pessoa não encontrada. Verifique o identificador informado.");
            }

            // Regra 3 (a principal do desafio):
            // se a pessoa for menor de idade (menos de 18 anos),
            // ela só pode ter DESPESAS, nunca receitas.
            bool pessoaEhMenorDeIdade = person.Age < 18;
            bool tentandoCadastrarReceita = dto.Type == TransactionType.Receita;

            if (pessoaEhMenorDeIdade && tentandoCadastrarReceita)
            {
                return BadRequest("Pessoas menores de idade só podem ter despesas cadastradas.");
            }

            // Se passou por todas as validações, monto e salvo a transação.
            var transaction = new Transaction
            {
                Id = Guid.NewGuid(),
                Description = dto.Description,
                Amount = dto.Amount,
                Type = dto.Type,
                PersonId = dto.PersonId
            };

            _context.Transactions.Add(transaction);
            await _context.SaveChangesAsync();

            return Ok(transaction);
        }
    }
}
