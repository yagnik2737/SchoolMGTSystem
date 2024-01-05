using ManageBackend.Services.Area;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ManageBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AreaController : ControllerBase
    {
        private readonly IAreaService _areaService;
        public AreaController(IAreaService areaService)
        {
            _areaService = areaService;
        }

        [HttpGet]
        [Route("getAllStates")]
        public async Task<IActionResult> getAllStates()
        {
           var states = await _areaService.getAllstats();
            return Ok(states);
        }

        [HttpGet]
        [Route("getAllCityBySID")]
        public async Task<IActionResult> getAllCityBySID([FromQuery]int sid)
        {
            var cities = await _areaService.getCityBySID(sid);
            return Ok(cities); 
        }
    }
}
