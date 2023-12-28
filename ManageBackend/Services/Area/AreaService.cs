using AutoMapper;
using ManageBackend.Models;
using ManageBackend.Services.Area.DTO;
using Microsoft.EntityFrameworkCore;

namespace ManageBackend.Services.Area
{
    public class AreaService : IAreaService
    {
        private readonly Sem6DbContext _context;
        public readonly IMapper _mapper;
        public AreaService(Sem6DbContext context , IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<List<stateDTO>> getAllstats()
        {
            var states = await _context.States.ToListAsync();
            return _mapper.Map<List<stateDTO>>(states);
        }

        public async Task<List<cityDTO>> getCityBySID(int sid)
        {
            var cities = await _context.Cities.Where(c => c.StateId == sid).ToListAsync();
            return _mapper.Map<List<cityDTO>>(cities);
        }

    }
}
