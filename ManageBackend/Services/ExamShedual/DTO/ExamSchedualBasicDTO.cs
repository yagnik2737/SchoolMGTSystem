namespace ManageBackend.Services.ExamShedual.DTO
{
    public class ExamSchedualBasicDTO
    {
        public int Id { get; set; }

        public string Name { get; set; }

        public DateTime? StartDate { get; set; }

        public DateTime? EndDate { get; set; }
    }

    public class ExamSchedualAttechemntDTO
    {
        public int Id { get; set; }

        public int ShedualId { get; set; }

        public int StandardId { get; set; }

        public string AttechemetUrl { get; set; }

        public int? CreatedById { get; set; }

    }

    public class ExamSchedualAttechemntBasiDTO
    {
        public int Id { get; set; }

        public int ShedualId { get; set; }

        public int StandardId { get; set; }

        public string Standard { get; set; }

        public int? CreatedById { get; set; }

        public string AttechemetUrl { get; set; }

        public string? CreatedBy { get; set; }

        public DateTime? createdDate {get; set;}

    }
}
