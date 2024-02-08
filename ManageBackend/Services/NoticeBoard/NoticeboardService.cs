using AutoMapper;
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

        public async Task<List<ManageBackend.Models.NoticeBoard>> GetAllNotice()
        {
            var Notice = await _context.NoticeBoards.ToListAsync();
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
            return inputdto;
        }

        //public async Task<ManageBackend.Models.NoticeBoard> updateNotice(NoticeboardBasicDTO inputdto);


    }
}
