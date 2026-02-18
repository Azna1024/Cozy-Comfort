using System;

namespace CozyComfortBackend.Models
{
    public class Blanket
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Material { get; set; }
        public int Stock { get; set; }
        public decimal Price { get; set; }

        // 🔗 Foreign key
        public int ManufacturerId { get; set; }
        public Manufacturer? Manufacturer { get; set; } // navigation property
    }
}
