using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class FeesPayment
{
    public int Id { get; set; }

    public int? StudId { get; set; }

    public decimal? FeesAmount { get; set; }

    public string FeesSchedualId { get; set; }

    public string PaymentType { get; set; }

    public string PayMentId { get; set; }

    public int? CreatedBy { get; set; }

    public DateTime? CreatedDate { get; set; }
}
