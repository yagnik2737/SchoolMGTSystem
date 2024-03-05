using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class Result
{
    public int ResultId { get; set; }

    public int? StdId { get; set; }

    public int? StudentId { get; set; }

    public int? SchedualId { get; set; }

    public int? M1 { get; set; }

    public int? M2 { get; set; }

    public int? M3 { get; set; }

    public int? M4 { get; set; }

    public int? M5 { get; set; }

    public int? M6 { get; set; }

    public int? M7 { get; set; }

    public int? TotalMarks { get; set; }

    public int? ObtainMarks { get; set; }

    public decimal? Persantage { get; set; }

    public string Decision { get; set; }

    public string Grad { get; set; }
}
