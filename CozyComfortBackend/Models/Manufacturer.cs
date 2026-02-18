using System.Collections.Generic;

namespace CozyComfortBackend.Models
{
    public class Manufacturer
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public int ProductionCapacity { get; set; }
        public int CurrentStock { get; set; }
        public string Email { get; set; }

        // Relationship: Manufacturer produces multiple blankets
        public List<Blanket> Blankets { get; set; }
    }
}
