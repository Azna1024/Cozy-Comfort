using CozyComfortBackend.Models;
using CozyComfortBackend.Services;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace CozyComfortBackend.Controllers
{
    [ApiController]
    [Route("api/distributors")]
    public class DistributorController : ControllerBase
    {
        private readonly DistributorService _service;

        public DistributorController(DistributorService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var distributors = await _service.GetAllAsync();
            return Ok(distributors);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var distributor = await _service.GetByIdAsync(id);
            if (distributor == null) return NotFound("Distributor not found.");
            return Ok(distributor);
        }

        [HttpPost]
        public async Task<IActionResult> Add([FromBody] Distributor distributor)
        {
            if (distributor == null) return BadRequest("Distributor cannot be null.");
            var added = await _service.AddAsync(distributor);
            return Ok(added);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Distributor updatedDistributor)
        {
            var distributor = await _service.GetByIdAsync(id);
            if (distributor == null) return NotFound("Distributor not found.");

            distributor.Name = updatedDistributor.Name;
            distributor.Stock = updatedDistributor.Stock;
            distributor.Address = updatedDistributor.Address;
            distributor.ContactPerson = updatedDistributor.ContactPerson;
            distributor.Email = updatedDistributor.Email;
            distributor.Phone = updatedDistributor.Phone;

            await _service.UpdateAsync(distributor);
            return Ok(distributor);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var distributor = await _service.GetByIdAsync(id);
            if (distributor == null) return NotFound("Distributor not found.");

            await _service.DeleteAsync(distributor);
            return Ok("Distributor deleted successfully.");
        }
    }
}
