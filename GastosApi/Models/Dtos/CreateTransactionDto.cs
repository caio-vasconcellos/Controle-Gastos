namespace GastosApi.Models.Dtos
{
    // Dados que o front-end precisa mandar para cadastrar uma transação nova.
    public class CreateTransactionDto
    {
        public string Description { get; set; } = string.Empty;
        public decimal Amount { get; set; }
        public TransactionType Type { get; set; }

        // Id da pessoa que é dona dessa transação.
        public Guid PersonId { get; set; }
    }
}
