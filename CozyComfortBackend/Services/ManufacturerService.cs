using CozyComfortBackend.Models;
using CozyComfortBackend.Data;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace CozyComfortBackend.Services
{
    public class ManufacturerService
    {
        private readonly CozyComfortDbContext _context;

        public ManufacturerService(CozyComfortDbContext context)
        {
            _context = context;
        }

        public async Task<List<Manufacturer>> GetAllAsync()
        {
            return await _context.Manufacturers.Include(m => m.Blankets).ToListAsync();
        }

        public async Task<Manufacturer> GetByIdAsync(int id)
        {
            return await _context.Manufacturers.Include(m => m.Blankets)
                                               .FirstOrDefaultAsync(m => m.Id == id);
        }

        public async Task<Manufacturer> AddAsync(Manufacturer manufacturer)
        {
            _context.Manufacturers.Add(manufacturer);
            await _context.SaveChangesAsync();
            return manufacturer;
        }

        public async Task UpdateAsync(Manufacturer manufacturer)
        {
            _context.Manufacturers.Update(manufacturer);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(Manufacturer manufacturer)
        {
            _context.Manufacturers.Remove(manufacturer);
            await _context.SaveChangesAsync();
        }
    }
}
