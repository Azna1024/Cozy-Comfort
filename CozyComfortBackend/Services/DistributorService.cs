using CozyComfortBackend.Data;
using CozyComfortBackend.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CozyComfortBackend.Services
{
    public class DistributorService
    {
        private readonly CozyComfortDbContext _context;

        public DistributorService(CozyComfortDbContext context)
        {
            _context = context;
        }

        public async Task<List<Distributor>> GetAllAsync()
        {
            return await _context.Distributors.ToListAsync();
        }

        public async Task<Distributor?> GetByIdAsync(int id)
        {
            return await _context.Distributors.FirstOrDefaultAsync(d => d.Id == id);
        }

        public async Task<Distributor> AddAsync(Distributor distributor)
        {
            await _context.Distributors.AddAsync(distributor);
            await _context.SaveChangesAsync();
            return distributor;
        }

        public async Task UpdateAsync(Distributor distributor)
        {
            _context.Distributors.Update(distributor);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(Distributor distributor)
        {
            _context.Distributors.Remove(distributor);
            await _context.SaveChangesAsync();
        }
    }
}
