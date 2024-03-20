using AutoMapper;
using DocumentFormat.OpenXml.InkML;
using ManageBackend.Models;
using ManageBackend.Services.NoticeBoard.DTO;
using Microsoft.EntityFrameworkCore;

namespace ManageBackend.Services.NoticeBoard
{
    public class NoticeboardService : INoticeboardService
    {
        private readonly Sem6DbContext _context;
        private readonly IMapper _mapper;
        public NoticeboardService(Sem6DbContext context , IMapper mapper)
        {
            _context = context; 
            _mapper = mapper;   
        }

        public async Task<List<NoticeboardBasicDTO>> GetAllNotice()
        {
            var Notice = await (from notice in _context.NoticeBoards
                                join users in _context.Users on notice.CreatedById equals users.Id
                                select new NoticeboardBasicDTO()
                                {
                                  Id = notice.Id,

                                  NoticeTitle = notice.NoticeTitle,

                                  Notice = notice.Notice,

                                  NoticeDate = notice.NoticeDate,

                                  EndDate = notice.EndDate,

                                  CreatedDate = notice.CreatedDate,

                                  CreatedBy = users.FirstName + " " + users.LastName,

                                  IsActive = notice.IsActive
                                }
                ).OrderByDescending(a => a.CreatedDate).ToListAsync();
            return Notice;
        }

        public async Task<ManageBackend.Models.NoticeBoard> GetSingleNoticeBoard(int Id)
        {
            var notice = await _context.NoticeBoards.Where(n => n.Id == Id).FirstOrDefaultAsync();
            return notice;
        }

        public async Task<ManageBackend.Models.NoticeBoard> AddNoticeBoard(ManageBackend.Models.NoticeBoard addData)
        {
            addData.CreatedDate = DateTime.Now;
            await _context.NoticeBoards.AddAsync(addData);
            await _context.SaveChangesAsync();
            return addData;
        }

        public async Task<ManageBackend.Models.NoticeBoard> updateNotice(ManageBackend.Models.NoticeBoard updateData)
        {
          var notice = await _context.NoticeBoards.Where(n => n.Id == updateData.Id).AsNoTracking().FirstOrDefaultAsync();
          if(notice != null) {
               _context.NoticeBoards.Update(updateData);
               await _context.SaveChangesAsync();
               return updateData;
            }
            else
            {
                return null;
            }
        }

       

        public async Task<bool>  DeleteNotice(int noticeId)
        {
            var notice = await _context.NoticeBoards.Where(n => n.Id == noticeId).FirstOrDefaultAsync();
            if (notice != null)
            {
                _context.NoticeBoards.Remove(notice);
                await _context.SaveChangesAsync();
                return true;
            }
            else
            {
                return false;
            }
        }


    }
}
