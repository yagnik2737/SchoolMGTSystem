namespace ManageBackend.Services.NoticeBoard.DTO
{
    public class NoticeboardBasicDTO
    {
        public int Id { get; set; }

        public string NoticeTitle { get; set; }

        public string Notice { get; set; }

        public DateOnly? NoticeDate { get; set; }

        public DateTime? EndDate { get; set; }

        public int? CreatedById { get; set; }

        public bool? IsActive { get; set; }
    }
}
