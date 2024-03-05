namespace ManageBackend.Services.Subjects.DTO
{
    public class SubjectBasicDTO
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Standards { get; set; }
        public int? CreatedById { get; set; }
        public bool? IsActive { get; set; }
        public int? ModifiedById { get; set; }
        public int? TotalMarks { get; set; }
    }

    public class subjectDto
    {
        public int Id { get; set; }
        public string? Name { get; set; }
        public string? Standards { get; set; }
        public string? ModifiedBy { get; set; }
        public DateTime? ModifiedDate { get; set; }
        public bool? IsActive { get; set; }
        public int? TotalMarks { get; set; }
    }

    public class SubjectstdDTO
    {
        public int Id { get; set; }
        public string? Name { get; set; }
        public string? Standards { get; set; }
        public int? TotalMarks { get; set; }
    }
}
