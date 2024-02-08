using ManageBackend.Services.Standards;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ManageBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StandardController : ControllerBase
    {
        private readonly IStandardServicecs _standardSer;
        public StandardController(IStandardServicecs standardSer)
        {
            _standardSer = standardSer;
        }

        [HttpGet]
        public async Task<IActionResult> GetStandards()
        {
            var standards = await _standardSer.GetStandards();
            return Ok(standards);
        }

        [HttpGet("GetStandardForCharts")]
        public async Task<IActionResult> GetStandardForCharts()
        {
            var standards = await _standardSer.getStandardforCharts();
            return Ok(standards);
        }
    }
}
