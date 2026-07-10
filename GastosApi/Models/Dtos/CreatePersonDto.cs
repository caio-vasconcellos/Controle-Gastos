namespace GastosApi.Models.Dtos
{
    // DTO = "Data Transfer Object", ou seja, uma classe usada só para
    // TRANSPORTAR dados entre o front-end e o back-end.
    //
    // Uso isso ao invés de receber a classe Person direto porque na hora
    // de CRIAR uma pessoa, o front-end não precisa (e nem deve) mandar o Id
    // -> o Id quem gera é o próprio back-end.
    public class CreatePersonDto
    {
        public string Name { get; set; } = string.Empty;
        public int Age { get; set; }
    }
}
