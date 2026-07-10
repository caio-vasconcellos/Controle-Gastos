using Microsoft.EntityFrameworkCore;
using GastosApi.Data;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

// Serviço necessário para os Controllers funcionarem.
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
    });

// Swagger: gera uma página onde testei a API direto pelo navegador.
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configuro o banco de dados SQLite, usando a connection string
// que está escrita lá no appsettings.json.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

// CORS: sem isso, o navegador bloqueia o front-end (React) de
// conseguir chamar essa API, porque eles rodam em portas diferentes.
builder.Services.AddCors(options =>
{
    options.AddPolicy("PermitirFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Aqui eu crio o banco de dados automaticamente quando a API sobe,
// caso ele ainda não exista. Assim não preciso rodar comando nenhum na mão.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.Migrate();
}

// Só mostro o Swagger quando estou rodando em ambiente de desenvolvimento.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("PermitirFrontend"); // preciso chamar isso antes dos Controllers
app.UseAuthorization();
app.MapControllers();

app.Run();
