using ManageBackend.Services.NoticeBoard.DTO;

namespace ManageBackend.Services.NoticeBoard
{
    public interface INoticeboardService
    {
        public Task<List<NoticeboardBasicDTO>> GetAllNotice();

        public Task<ManageBackend.Models.NoticeBoard> GetSingleNoticeBoard(int Id);

        public Task<ManageBackend.Models.NoticeBoard> AddNoticeBoard(ManageBackend.Models.NoticeBoard addData);

        public Task<ManageBackend.Models.NoticeBoard> updateNotice(ManageBackend.Models.NoticeBoard updateData);

        public Task<bool> DeleteNotice(int noticeId);

    }
}
