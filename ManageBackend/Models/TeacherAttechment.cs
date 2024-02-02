using System;
using System.Collections.Generic;

namespace ManageBackend.Models;

public partial class TeacherAttechment
{
    public int Id { get; set; }

    public int? TeacherId { get; set; }

    public string FileName { get; set; }

    public string FileData { get; set; }

    public DateTime? CreatedDate { get; set; }
}

public class teacherOutputDTO
{
    public int Id { get; set; }
    public string FirstName { get; set; }
    public string EmailAddress { get; set; }
    public string PhoneNo { get; set; }
    public int? standardId { get; set; }
    public bool? IsActive { get; set; }
    public string? Img { get; set; }
}
