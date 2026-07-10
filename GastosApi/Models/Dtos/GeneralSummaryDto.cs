namespace GastosApi.Models.Dtos
{
    // Esse DTO representa o resumo GERAL: a lista com o resumo de cada
    // pessoa, mais o total somando todo mundo junto.
    public class GeneralSummaryDto
    {
        public List<PersonSummaryDto> People { get; set; } = new();

        public decimal TotalIncome { get; set; }
        public decimal TotalExpense { get; set; }
        public decimal Balance { get; set; }
    }
}
