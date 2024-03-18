using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class FessAmount
{
    public int Id { get; set; }

    public int? StandId { get; set; }

    public int? Month { get; set; }

    public int? Amount { get; set; }

    public DateTime? CreatedDate { get; set; }
}
