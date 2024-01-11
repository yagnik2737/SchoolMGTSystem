namespace ManageBackend.Services.Gallary.DTO
{
    public class GallaryBasicDTO
    {
        public int Id { get; set; }

        public string Title { get; set; }

        public string Description { get; set; }

        public DateTime? Date { get; set; }

        public long? CreatedById { get; set; }

        public string ByteImg { get; set; }

        public bool? IsActive { get; set; }
    }
}
