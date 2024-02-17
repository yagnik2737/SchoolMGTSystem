namespace ManageBackend.Services.NoticeBoard
{
    public interface INoticeboardService
    {
        public Task<List<ManageBackend.Models.NoticeBoard>> GetAllNotice();

        public Task<ManageBackend.Models.NoticeBoard> GetSingleNoticeBoard(int Id);

        public Task<ManageBackend.Models.NoticeBoard> AddNoticeBoard(ManageBackend.Models.NoticeBoard inputdto);

        public Task<ManageBackend.Models.NoticeBoard> updateNotice(ManageBackend.Models.NoticeBoard inputdto);

        public Task<bool> DeleteNotice(int noticeId);

    }
}
