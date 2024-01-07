using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class Standard
{
    public int Id { get; set; }

    public string Name { get; set; }

    public int? TeacherId { get; set; }

    public bool? IsActive { get; set; }

    public DateTime? CreatedDate { get; set; }
}
