using CozyComfortBackend.Data;
using CozyComfortBackend.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace CozyComfortBackend.Services
{
    public class OrderService
    {
        private readonly CozyComfortDbContext _context;

        public OrderService(CozyComfortDbContext context)
        {
            _context = context;
        }
        public async Task<Order> PlaceOrderAsync(Order order)
        {
            var blanket = await _context.Blankets
                .FirstOrDefaultAsync(b => b.Id == order.BlanketId);
            if (blanket == null)
                throw new Exception("Blanket not found.");

            if (order.Quantity > blanket.Stock)
                throw new Exception($"Insufficient stock. Only {blanket.Stock} available.");
            blanket.Stock -= order.Quantity;
            _context.Blankets.Update(blanket);

            await _context.Orders.AddAsync(order);
            await _context.SaveChangesAsync();
            return order;
        }
        public async Task<Blanket?> GetBlanketByIdAsync(int id)
        {
            return await _context.Blankets
                .FirstOrDefaultAsync(b => b.Id == id);
        }
        public async Task<Order> UpdateOrderWithStockAsync(
            Order existing,
            Order updated)
        {
            var blanket = await _context.Blankets
                .FirstOrDefaultAsync(b => b.Id == existing.BlanketId);
            if (blanket == null)
                throw new Exception("Blanket not found.");
            if (existing.Status != "Approved"
                && updated.Status == "Approved")
            {
                if (updated.Quantity > blanket.Stock)
                    throw new Exception(
                        $"Insufficient stock. Only {blanket.Stock} available.");
                blanket.Stock -= updated.Quantity;
            }
            // 🔴 Approved → Rejected / Cancelled
            if (existing.Status == "Approved" &&
                (updated.Status == "Rejected"
                || updated.Status == "Cancelled"))
            {
                blanket.Stock += existing.Quantity;
            }
            // update blanket
            _context.Blankets.Update(blanket);
            // update order
            existing.Status = updated.Status;
            existing.Quantity = updated.Quantity;
            existing.DistributorId = updated.DistributorId;
            existing.SellerId = updated.SellerId;
            existing.BlanketId = updated.BlanketId;
            existing.OrderDate = updated.OrderDate;

            _context.Orders.Update(existing);

            await _context.SaveChangesAsync();

            return existing;
        }
        // GET ALL ORDERS
        
        public async Task<List<Order>> GetOrdersAsync()
        {
            return await _context.Orders.ToListAsync();
        }
        // GET ORDER BY ID
        
        public async Task<Order?> GetByIdAsync(int id)
        {
            return await _context.Orders
                .FirstOrDefaultAsync(o => o.Id == id);
        }

        // BASIC UPDATE (no stock logic)
        
        public async Task UpdateAsync(Order order)
        {
            _context.Orders.Update(order);
            await _context.SaveChangesAsync();
        }       
        // DELETE ORDER       
        public async Task DeleteAsync(Order order)
        {
            _context.Orders.Remove(order);
            await _context.SaveChangesAsync();
        }
    }
}
