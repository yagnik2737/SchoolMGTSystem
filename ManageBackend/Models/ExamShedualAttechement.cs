using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class ExamShedualAttechement
{
    public int Id { get; set; }

    public int ShedualId { get; set; }

    public int StandardId { get; set; }

    public string AttechemetUrl { get; set; }

    public int? CreatedById { get; set; }

    public DateTime? CreatedDate { get; set; }
}
