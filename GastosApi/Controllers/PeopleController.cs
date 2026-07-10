using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GastosApi.Data;
using GastosApi.Models;
using GastosApi.Models.Dtos;

namespace GastosApi.Controllers
{
    // Esse controller cuida de tudo relacionado a PESSOAS:
    // listar, cadastrar e deletar.
    [ApiController]
    [Route("api/[controller]")] // vira a rota: /api/people
    public class PeopleController : ControllerBase
    {
        private readonly AppDbContext _context;

        // O ASP.NET entrega o AppDbContext pra gente automaticamente aqui.
        public PeopleController(AppDbContext context)
        {
            _context = context;
        }

        // GET /api/people
        // Lista todas as pessoas cadastradas.
        [HttpGet]
        public async Task<ActionResult<List<Person>>> GetAll()
        {
            var people = await _context.People.ToListAsync();
            return Ok(people);
        }

        // POST /api/people
        // Cadastra uma pessoa nova.
        [HttpPost]
        public async Task<ActionResult<Person>> Create(CreatePersonDto dto)
        {
            // Validação simples: nome é obrigatório.
            if (string.IsNullOrWhiteSpace(dto.Name))
            {
                return BadRequest("O nome é obrigatório.");
            }

            // Validação simples: idade não pode ser negativa.
            if (dto.Age < 0)
            {
                return BadRequest("A idade não pode ser negativa.");
            }

            // Monto o objeto Person a partir dos dados recebidos.
            var person = new Person
            {
                Id = Guid.NewGuid(), // gero o Id aqui mesmo, o front não manda isso
                Name = dto.Name,
                Age = dto.Age
            };

            // Adiciono na tabela e salvo no banco.
            _context.People.Add(person);
            await _context.SaveChangesAsync();

            return Ok(person);
        }

        // DELETE /api/people/{id}
        // Remove uma pessoa e, junto, todas as transações dela.
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            // Uso Include() para carregar também as transações dessa pessoa.
            var person = await _context.People
                .Include(p => p.Transactions)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (person == null)
            {
                return NotFound("Pessoa não encontrada.");
            }

            // Como configuramos o "delete em cascata" no AppDbContext,
            // ao remover a pessoa, o próprio banco já remove as
            // transações dela automaticamente.
            _context.People.Remove(person);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
