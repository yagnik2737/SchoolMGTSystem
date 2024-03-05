namespace ManageBackend.Services.NoticeBoard.DTO
{
    public class NoticeboardBasicDTO
    {
        public int Id { get; set; }

        public string NoticeTitle { get; set; }

        public string Notice { get; set; }

        public DateTime? NoticeDate { get; set; }

        public DateTime? EndDate { get; set; }

        public DateTime? CreatedDate { get; set; }

        public string CreatedBy { get; set; }

        public bool? IsActive { get; set; }
    }
}
