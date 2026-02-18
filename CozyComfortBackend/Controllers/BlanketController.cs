using CozyComfortBackend.Models;
using CozyComfortBackend.Services;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace CozyComfortBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")] // => api/blankets
    public class BlanketsController : ControllerBase
    {
        private readonly BlanketService _service;

        public BlanketsController(BlanketService service)
        {
            _service = service;
        }

        [HttpGet]
        public IActionResult GetAll() => Ok(_service.GetAll());

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var blanket = _service.GetById(id);
            if (blanket == null) return NotFound("Blanket not found.");
            return Ok(blanket);
        }

        [HttpPost]
        public IActionResult Create([FromBody] Blanket blanket)
        {
            if (blanket == null) return BadRequest("Blanket cannot be null.");
            _service.Add(blanket);
            return Ok(blanket);
        }

        [HttpPut("{id}")]
        public IActionResult Update(int id, [FromBody] Blanket updated)
        {
            var blanket = _service.GetById(id);
            if (blanket == null) return NotFound("Blanket not found.");

            blanket.Name = updated.Name;
            blanket.Material = updated.Material;
            blanket.Stock = updated.Stock;
            blanket.Price = updated.Price;

            _service.Update(blanket);
            return Ok(blanket);
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var blanket = _service.GetById(id);
            if (blanket == null)
                return NotFound("Blanket not found.");

            try
            {
                _service.Delete(blanket);
                return Ok("Blanket deleted successfully.");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

    }
}
