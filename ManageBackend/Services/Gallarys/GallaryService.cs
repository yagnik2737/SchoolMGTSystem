using AutoMapper;
using ManageBackend.Models;
using ManageBackend.Services.Gallary.DTO;
using Microsoft.EntityFrameworkCore;


namespace ManageBackend.Services.Gallary
{
    public class GallaryService:IGallaryService
    {
        private readonly Sem6DbContext _context;
        private readonly IMapper _mapper;
        public GallaryService(Sem6DbContext context,IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<GallaryBasicDTO> Create(GallaryBasicDTO inputDTO)
        {
            var entity = _mapper.Map<ManageBackend.Models.Gallary>(inputDTO);
            entity.CreatedDate = DateTime.Now;
            entity.Date = entity.Date.Value.AddDays(1);
            await _context.Gallaries.AddAsync(entity);
            await _context.SaveChangesAsync();
            return _mapper.Map<GallaryBasicDTO>(entity);
        }

        public async Task<GallaryBasicDTO> Update(GallaryBasicDTO inputDTO)
        {
            var entity = await _context.Gallaries.Where(x => x.Id == inputDTO.Id).FirstOrDefaultAsync();
            if(entity != null)
            {
                var mapped = _mapper.Map<GallaryBasicDTO, ManageBackend.Models.Gallary>(inputDTO, entity);
                 _context.Update(mapped);
                await _context.SaveChangesAsync();
                return inputDTO;
            }
            else
            {
                return null;
            }
        }

        public async Task<Boolean> Delete(int id)
        {
            var entity = await _context.Gallaries.Where(x => x.Id == id).FirstOrDefaultAsync();

            if(entity != null) {
                _context.Gallaries.Remove(entity);
                await _context.SaveChangesAsync();
                return true;
            }
            else
            {
                return false;
            }
        }

        public async Task<GallaryBasicDTO> GetById(int Id)
        {
            var result = await _context.Gallaries.Where(g => g.Id == Id).FirstOrDefaultAsync();

            if(result != null)
            {
                var mapper = _mapper.Map<GallaryBasicDTO>(result);
                return mapper;
            }
            else
            {
                return null;
            }
           
        }

        
        public async Task<List<GallaryBasicDTO>> getAllGallarys()
        {
            var gallaryList = await _context.Gallaries.OrderByDescending(g => g.CreatedDate).ToListAsync();
            return _mapper.Map<List<GallaryBasicDTO>>(gallaryList);
        }
    }
}
