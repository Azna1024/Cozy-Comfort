using CozyComfortBackend.Data;
using CozyComfortBackend.Models;
using System.Security.Cryptography;
using System.Text;

namespace CozyComfortBackend.Services
{
    public class AuthService
    {
        private readonly CozyComfortDbContext _context;
        public AuthService(CozyComfortDbContext context)
        {
            _context = context;
        }
        // REGISTER
        public User Register(RegisterRequest request)
        {
            if (_context.Users.Any(u => u.Email == request.Email))
                throw new Exception("Email already registered.");
            var user = new User
            {
                FirstName = request.FirstName,
                LastName = request.LastName,
                Email = request.Email,
                Role = request.Role,
                PasswordHash = ComputeSha256Hash(request.Password)
            };
            _context.Users.Add(user);
            _context.SaveChanges();

            user.PasswordHash = null;
            return user;
        }
        // LOGIN
        public User? Login(string email, string password)
        {
            var passwordHash = ComputeSha256Hash(password);
            var user = _context.Users
                .FirstOrDefault(u => u.Email == email && u.PasswordHash == passwordHash);
            if (user != null)
                user.PasswordHash = null;
            return user;
        }
        private string ComputeSha256Hash(string rawData)
        {
            using SHA256 sha256Hash = SHA256.Create();
            var bytes = sha256Hash.ComputeHash(Encoding.UTF8.GetBytes(rawData));
            var builder = new StringBuilder();
            foreach (var b in bytes)
                builder.Append(b.ToString("x2"));
            return builder.ToString();
        }
    }
}
