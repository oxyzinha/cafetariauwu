using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors();
builder.Services.AddDbContext<AppDb>(opt => opt.UseSqlite("Data Source=../cafetaria.db"));

var app = builder.Build();
app.UseCors(p => p.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());

// --- ROTAS ---
app.MapGet("/api/produtos", async (AppDb db) => await db.Produtos.ToListAsync());

app.MapPatch("/api/produtos/{id}/stock", async (int id, Produto input, AppDb db) => {
    var p = await db.Produtos.FindAsync(id);
    if (p == null) return Results.NotFound();
    p.EmFalta = input.EmFalta;
    await db.SaveChangesAsync();
    return Results.Ok(p);
});

app.MapGet("/api/usuarios", async (AppDb db) => await db.Usuarios.ToListAsync());
app.MapPost("/api/usuarios/login", async (Usuario login, AppDb db) => {
    var user = await db.Usuarios.FirstOrDefaultAsync(u => u.Username == login.Username && u.Password == login.Password);
    return user is null ? Results.Unauthorized() : Results.Ok(user);
});
app.MapPost("/api/usuarios/register", async (Usuario user, AppDb db) => {
    db.Usuarios.Add(user);
    await db.SaveChangesAsync();
    return Results.Ok(user);
});

app.MapGet("/api/pedidos", async (AppDb db) => await db.Pedidos.ToListAsync());
app.MapPost("/api/pedidos", async (Pedido p, AppDb db) => {
    db.Pedidos.Add(p);
    await db.SaveChangesAsync();
    return Results.Ok(p);
});

// --- INICIALIZAÇÃO E "FIXAR" DADOS ---
using (var scope = app.Services.CreateScope()) {
    var db = scope.ServiceProvider.GetRequiredService<AppDb>();
    db.Database.EnsureCreated();

    // Se não houver produtos, criamos os primeiros automaticamente
    if (!db.Produtos.Any()) {
        db.Produtos.AddRange(
            new Produto { Nome = "Café Espresso", Preco = 0.80, ImagemUrl = "https://cdn-icons-png.flaticon.com/512/924/924514.png", EmFalta = false },
            new Produto { Nome = "Bolo de Chocolate", Preco = 2.50, ImagemUrl = "https://cdn-icons-png.flaticon.com/512/2682/2682431.png", EmFalta = false },
            new Produto { Nome = "Sumo de Laranja", Preco = 1.80, ImagemUrl = "https://cdn-icons-png.flaticon.com/512/2442/2442019.png", EmFalta = false }
        );
        db.SaveChanges();
    }
}

app.Run();

class Produto { public int Id { get; set; } public string Nome { get; set; } = ""; public double Preco { get; set; } public string? ImagemUrl { get; set; } public bool EmFalta { get; set; } }
class Usuario { public int Id { get; set; } public string Username { get; set; } = ""; public string Password { get; set; } = ""; public string Role { get; set; } = "cliente"; }
class Pedido { public int Id { get; set; } public int ClienteId { get; set; } public double Total { get; set; } public string Status { get; set; } = "Pendente"; }
class AppDb : DbContext {
    public AppDb(DbContextOptions<AppDb> options) : base(options) { }
    public DbSet<Produto> Produtos => Set<Produto>();
    public DbSet<Usuario> Usuarios => Set<Usuario>();
    public DbSet<Pedido> Pedidos => Set<Pedido>();
}