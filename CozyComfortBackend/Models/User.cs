namespace CozyComfortBackend.Models
{
    public class User
    {
        public int Id { get; set; }

        public string FirstName { get; set; }

        public string LastName { get; set; }

        public string Email { get; set; }

        // Store HASHED password only
        public string PasswordHash { get; set; }

        public string Role { get; set; } // Manufacturer, Distributor, Seller
    }
}
