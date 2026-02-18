using System;

namespace CozyComfortBackend.Models
{
    public class Order
    {
        public int Id { get; set; }  
        public int BlanketId { get; set; }  
        public int SellerId { get; set; }   
        public int DistributorId { get; set; } 
        public int Quantity { get; set; }
        public DateTime OrderDate { get; set; } = DateTime.Now;
        public string Status { get; set; } = "Pending";
    }

    // DTO for updating status
    public class UpdateOrderStatusDto
    {
        public string Status { get; set; } = string.Empty;
    }
}
