using System.ComponentModel.DataAnnotations;

namespace ManageBackend.Services.Fees.DTO
{
    public class FeesDTO
    {
    }

    public class MerchantOrder
    {
        public string OrderId { get; set; }
        public string RazorpayKey { get; set; }
        public int Amount { get; set; }
        public string Currency { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public string Address { get; set; }
        public string Description { get; set; }
    }

    public class PaymentRequest
    {
        [Required]
        public string Name { get; set; }
        [Required]
        public string Email { get; set; }
        [Required]
        public string PhoneNumber { get; set; }
        [Required]
        public string Address { get; set; }
        [Required]
        public int Amount { get; set; }
    }

    public class paymentCompleteDTO
    {
        public int StudentId { get; set; }
        public string OrderId { get; set; }
        public string PaymentId { get; set; }
    

        public decimal? FeesAmount { get; set; }

        public string FeesSchedualId { get; set; }




    }

}
