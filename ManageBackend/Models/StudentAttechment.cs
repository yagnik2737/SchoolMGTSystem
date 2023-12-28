using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class StudentAttechment
{
    public int Id { get; set; }

    public int? StudId { get; set; }

    public string FileName { get; set; }

    public string FileData { get; set; }

    public DateTime? CreatedDate { get; set; }
}
