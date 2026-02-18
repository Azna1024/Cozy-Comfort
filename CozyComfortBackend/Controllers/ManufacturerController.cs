using Microsoft.AspNetCore.Mvc;
using CozyComfortBackend.Models;
using CozyComfortBackend.Services;
using System.Threading.Tasks;

namespace CozyComfortBackend.Controllers
{
    [ApiController]
    [Route("api/manufacturers")]
    public class ManufacturerController : ControllerBase
    {
        private readonly ManufacturerService _service;

        public ManufacturerController(ManufacturerService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var manufacturers = await _service.GetAllAsync();
            return Ok(manufacturers);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var manufacturer = await _service.GetByIdAsync(id);
            if (manufacturer == null) return NotFound("Manufacturer not found.");
            return Ok(manufacturer);
        }

        [HttpPost]
        public async Task<IActionResult> Add([FromBody] Manufacturer manufacturer)
        {
            if (manufacturer == null) return BadRequest("Manufacturer cannot be null.");
            var added = await _service.AddAsync(manufacturer);
            return Ok(added);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Manufacturer updated)
        {
            var manufacturer = await _service.GetByIdAsync(id);
            if (manufacturer == null) return NotFound("Manufacturer not found.");

            manufacturer.Name = updated.Name;
            manufacturer.ProductionCapacity = updated.ProductionCapacity;
            manufacturer.CurrentStock = updated.CurrentStock;
            manufacturer.Email = updated.Email;

            await _service.UpdateAsync(manufacturer);
            return Ok(manufacturer);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var manufacturer = await _service.GetByIdAsync(id);
            if (manufacturer == null) return NotFound("Manufacturer not found.");

            await _service.DeleteAsync(manufacturer);
            return Ok("Manufacturer deleted successfully.");
        }
    }
}
