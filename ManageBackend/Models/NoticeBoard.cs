using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class NoticeBoard
{
    public int Id { get; set; }

    public string NoticeTitle { get; set; }

    public string Notice { get; set; }

    public DateOnly? NoticeDate { get; set; }

    public DateTime? EndDate { get; set; }

    public DateTime? CreatedDate { get; set; }

    public int? CreatedById { get; set; }

    public bool? IsActive { get; set; }
}
