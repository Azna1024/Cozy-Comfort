using Microsoft.EntityFrameworkCore;
using CozyComfortBackend.Models;

namespace CozyComfortBackend.Data
{
    public class CozyComfortDbContext : DbContext
    {
        public CozyComfortDbContext(DbContextOptions<CozyComfortDbContext> options)
            : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<Blanket> Blankets { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<Distributor> Distributors { get; set; }
        public DbSet<Manufacturer> Manufacturers { get; set; }
    }
}
