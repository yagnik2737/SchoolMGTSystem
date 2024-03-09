using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class StudentResultMap
{
    public int Id { get; set; }

    public int? StdId { get; set; }

    public int? SchedualId { get; set; }

    public int? S1id { get; set; }

    public string S1tmarks { get; set; }

    public int? S2id { get; set; }

    public string S2tmarks { get; set; }

    public int? S3id { get; set; }

    public string S3tmarks { get; set; }

    public int? S4id { get; set; }

    public string S4tmarks { get; set; }

    public int? S5id { get; set; }

    public string S5tmarks { get; set; }

    public int? S6id { get; set; }

    public string S6tmarks { get; set; }

    public int? S7id { get; set; }

    public string S7tmarks { get; set; }

    public bool? IsPublished { get; set; }

    public DateTime? CreatedDate { get; set; }

    public int? CreatedById { get; set; }

    public int? UpdatedById { get; set; }
}
