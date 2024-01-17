using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class ExamShedual
{
    public int Id { get; set; }

    public string Name { get; set; }

    public DateTime? StartDate { get; set; }

    public DateTime? EndDate { get; set; }

    public DateTime? CreatedDate { get; set; }
}
