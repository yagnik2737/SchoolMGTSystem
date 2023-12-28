using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class UserAttechment
{
    public int Id { get; set; }

    public long? UserId { get; set; }

    public string FileName { get; set; }

    public string FileData { get; set; }

    public DateTime? CreatedDate { get; set; }
}
