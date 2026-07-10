namespace GastosApi.Models
{
    // Um enum é tipo uma "lista fixa de opções".
    // Aqui uso isso pra não deixar o usuário digitar "receita", "Receita", "RECEITA"
    // de jeitos diferentes. Só existem essas 2 opções possíveis.
    public enum TransactionType
    {
        Receita = 1, // dinheiro que ENTRA
        Despesa = 2  // dinheiro que SAI
    }
}
