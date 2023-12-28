using ManageBackend.Models;
using ManageBackend.Services.Area.DTO;

namespace ManageBackend.Services.Area
{
    public interface IAreaService
    {
        public Task<List<stateDTO>> getAllstats();

        public Task<List<cityDTO>> getCityBySID(int sid);
     }
}
