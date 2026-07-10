using Microsoft.EntityFrameworkCore;
using GastosApi.Models;

namespace GastosApi.Data
{
    // Essa classe é a "ponte" entre o C# e o banco de dados.
    // É por meio dela que a gente consulta, adiciona, atualiza e remove dados.
    public class AppDbContext : DbContext
    {
        // O ASP.NET já cuida de criar essa classe pra gente (Injeção de Dependência),
        // então só precisamos receber as opções e repassar pro DbContext.
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        // Cada DbSet abaixo vira uma tabela no banco.
        public DbSet<Person> People { get; set; }
        public DbSet<Transaction> Transactions { get; set; }

        // Aqui eu configuro uma regra importante do desafio:
        // quando uma pessoa é deletada, todas as transações dela também
        // precisam ser apagadas junto (é o que chamam de "delete em cascata").
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Transaction>()
                .HasOne(transaction => transaction.Person)
                .WithMany(person => person.Transactions)
                .HasForeignKey(transaction => transaction.PersonId)
                .OnDelete(DeleteBehavior.Cascade);

            base.OnModelCreating(modelBuilder);
        }
    }
}
