using System.ComponentModel.DataAnnotations;

namespace GastosApi.Models
{
    // Essa classe representa uma TRANSAÇÃO (uma receita ou uma despesa)
    // que pertence a uma pessoa.
    public class Transaction
    {
        // Id único da transação, gerado automaticamente.
        public Guid Id { get; set; }

        // Descrição da transação. Ex: "Salário", "Conta de luz", etc.
        [Required]
        [MaxLength(200)]
        public string Description { get; set; } = string.Empty;

        // Valor da transação. Tem que ser maior que zero, não faz sentido
        // cadastrar uma transação de R$ 0,00 ou valor negativo.
        [Range(0.01, double.MaxValue, ErrorMessage = "O valor deve ser maior que zero")]
        public decimal Amount { get; set; }

        // Tipo da transação: Receita ou Despesa (olha o enum TransactionType).
        public TransactionType Type { get; set; }

        // Aqui guardo o Id da pessoa dona dessa transação.
        // Isso é o que a gente chama de "chave estrangeira".
        public Guid PersonId { get; set; }

        // Essa propriedade permite acessar os dados completos da pessoa
        // a partir da transação (ex: transaction.Person.Name).
        // O Entity Framework já entende que isso se liga com PersonId acima,
        // então não precisei configurar nada extra.
        public Person? Person { get; set; }
    }
}
