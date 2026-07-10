using System.ComponentModel.DataAnnotations;

namespace GastosApi.Models
{
    // Essa classe representa uma PESSOA cadastrada no sistema.
    // Cada propriedade aqui vira uma coluna na tabela do banco de dados.
    public class Person
    {
        // Id único da pessoa. O tipo Guid gera um código bem grande e único
        // automaticamente, então não precisamos nos preocupar em gerar isso na mão.
        public Guid Id { get; set; }

        // Nome da pessoa. Marquei como obrigatório e com tamanho máximo de 100 letras.
        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        // Idade da pessoa. Coloquei um limite de 0 a 150 só pra evitar valores loucos.
        [Range(0, 150)]
        public int Age { get; set; }

        // Uma pessoa pode ter várias transações (1 pessoa -> N transações).
        // Essa lista é usada pelo Entity Framework para saber desse relacionamento.
        // Pode ficar nula porque uma pessoa pode não ter nenhuma transação ainda.
        public List<Transaction>? Transactions { get; set; }
    }
}
