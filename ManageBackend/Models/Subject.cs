using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class Subject
{
    public int Id { get; set; }

    public string Name { get; set; }

    public string Standards { get; set; }

    public DateTime? CreatedDate { get; set; }

    public int? CreatedById { get; set; }

    public bool? IsActive { get; set; }

    public DateTime? ModifiedDate { get; set; }

    public int? ModifiedById { get; set; }

    public int? TotalMarks { get; set; }
}
