using CozyComfortBackend.Data;
using Microsoft.AspNetCore.Mvc;

namespace CozyComfortBackend.Controllers
{
    [ApiController]
    [Route("api/users")]
    public class UserController : ControllerBase
    {
        private readonly CozyComfortDbContext _context;

        public UserController(CozyComfortDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetUsers()
            => Ok(_context.Users.ToList());
    }
}
