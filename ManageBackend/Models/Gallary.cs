using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class Gallary
{
    public int Id { get; set; }

    public string Title { get; set; }

    public string Description { get; set; }

    public DateTime? Date { get; set; }

    public DateTime? CreatedDate { get; set; }

    public long? CreatedById { get; set; }

    public string ByteImg { get; set; }

    public bool? IsActive { get; set; }
}
