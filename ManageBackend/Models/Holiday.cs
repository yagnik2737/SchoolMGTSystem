using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class Holiday
{
    public int Id { get; set; }

    public string HolidayName { get; set; }

    public DateOnly? StartDate { get; set; }

    public DateOnly? EndDate { get; set; }

    public bool? IsActive { get; set; }

    public DateTime? CreatedDate { get; set; }
}
