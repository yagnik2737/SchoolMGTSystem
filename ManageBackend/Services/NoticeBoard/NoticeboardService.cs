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
                ).ToListAsync();
            return Notice;
        }

        public async Task<ManageBackend.Models.NoticeBoard> GetSingleNoticeBoard(int Id)
        {
            var notice = await _context.NoticeBoards.Where(n => n.Id == Id).FirstOrDefaultAsync();
            return notice;
        }

        public async Task<ManageBackend.Models.NoticeBoard> AddNoticeBoard(ManageBackend.Models.NoticeBoard inputdto)
        {
            inputdto.CreatedDate = DateTime.Now;
            await _context.NoticeBoards.AddAsync(inputdto);
            _context.SaveChangesAsync();
            return inputdto;
        }

        public async Task<ManageBackend.Models.NoticeBoard> updateNotice(ManageBackend.Models.NoticeBoard inputdto)
        {
          var notice = await _context.NoticeBoards.Where(n => n.Id == inputdto.Id).FirstOrDefaultAsync();
          if(notice != null) {
                _context.Update(inputdto);
                _context.SaveChangesAsync();
                 return inputdto;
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
                _context.Remove(notice);
                _context.SaveChangesAsync();
                return true;
            }
            else
            {
                return false;
            }
        }


    }
}
