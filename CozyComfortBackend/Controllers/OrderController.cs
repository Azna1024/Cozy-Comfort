using CozyComfortBackend.Models;
using CozyComfortBackend.Services;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Threading.Tasks;

namespace CozyComfortBackend.Controllers
{
    [ApiController]
    [Route("api/orders")]
    public class OrdersController : ControllerBase
    {
        private readonly OrderService _service;

        public OrdersController(OrderService service)
        {
            _service = service;
        }

        // GET: api/orders
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var orders = await _service.GetOrdersAsync();
            return Ok(orders);
        }

        // GET: api/orders/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var order = await _service.GetByIdAsync(id);
            if (order == null) return NotFound("Order not found.");
            return Ok(order);
        }

        // POST: api/orders
        [HttpPost]
        public async Task<IActionResult> PlaceOrder([FromBody] Order order)
        {
            if (order == null) return BadRequest("Order cannot be null.");

            try
            {
                var result = await _service.PlaceOrderAsync(order);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        // PUT: api/orders/{id}/status
        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdateStatus(int id, [FromBody] UpdateOrderStatusDto dto)
        {
            if (dto == null || string.IsNullOrEmpty(dto.Status))
                return BadRequest("Status is required.");

            var order = await _service.GetByIdAsync(id);
            if (order == null) return NotFound("Order not found.");

            Console.WriteLine($"Updating Order {id} to status: {dto.Status}");

            order.Status = dto.Status;

            await _service.UpdateAsync(order); // Basic update, no stock logic

            return Ok(order);
        }

        // DELETE: api/orders/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var order = await _service.GetByIdAsync(id);
            if (order == null) return NotFound("Order not found.");

            await _service.DeleteAsync(order);
            return Ok("Order deleted successfully.");
        }
    }
}
