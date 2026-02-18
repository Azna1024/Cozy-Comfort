using CozyComfortBackend.Data;
using CozyComfortBackend.Models;
using System.Collections.Generic;
using System.Linq;

namespace CozyComfortBackend.Services
{
    public class BlanketService
    {
        private readonly CozyComfortDbContext _context;

        public BlanketService(CozyComfortDbContext context)
        {
            _context = context;
        }

        public List<Blanket> GetAll() => _context.Blankets.ToList();
        public Blanket? GetById(int id) => _context.Blankets.FirstOrDefault(b => b.Id == id);

        public void Add(Blanket blanket)
        {
            _context.Blankets.Add(blanket);
            _context.SaveChanges();
        }

        public void Update(Blanket blanket)
        {
            _context.Blankets.Update(blanket);
            _context.SaveChanges();
        }

        public void Delete(Blanket blanket)
        {
            var hasOrders = _context.Orders.Any(o => o.BlanketId == blanket.Id);

            if (hasOrders)
                throw new Exception("Cannot delete blanket — orders already exist.");

            _context.Blankets.Remove(blanket);
            _context.SaveChanges();
        }

    }
}
