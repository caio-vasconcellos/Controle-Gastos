namespace GastosApi.Models.Dtos
{
    // Esse DTO representa o resumo financeiro de UMA pessoa:
    // quanto ela recebeu, quanto ela gastou e qual o saldo dela.
    public class PersonSummaryDto
    {
        public Guid PersonId { get; set; }
        public string Name { get; set; } = string.Empty;
        public int Age { get; set; }

        public decimal TotalIncome { get; set; }  // soma de todas as receitas dela
        public decimal TotalExpense { get; set; } // soma de todas as despesas dela
        public decimal Balance { get; set; }       // receitas - despesas
    }
}
