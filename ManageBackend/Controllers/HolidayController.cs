using ManageBackend.Services.Holiday;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;

namespace ManageBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HolidayController : ControllerBase
    {
        private readonly IHolidayService _holidayService;
        public HolidayController(IHolidayService holidayService)
        {
            _holidayService = holidayService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllHoliday()
        {
            var holidays = await _holidayService.getAllHoliday();
            return Ok(holidays);
        }

        [HttpDelete]
        public async Task<IActionResult> DeleteHoliday(int holidayId)
        {
            var IsDelete = await _holidayService.DeleteSingleHoliday(holidayId);
            if (IsDelete)
            {
                return Ok(new { success = true, message = "Holiday Deleted successfully" });
            }
            else
            {
                return NotFound();
            }
        }

        [HttpGet("GetSingleHoliday")]
        public async Task<IActionResult> GetSingleHoliday(int holidayId)
        {
            var holiday = await _holidayService.getSingleHoliday(holidayId);
            return Ok(holiday);
        }

        [HttpPost("InsertUpdate")]
        public async Task<IActionResult> InsertUpdate([FromBody] ManageBackend.Models.Holiday inputDTO)
        {

            try
            {
                if (inputDTO.Id > 0)
                {
                    var result = await _holidayService.UpdateHoliday(inputDTO);

                    if (result != null)
                    {
                        return Ok(new { success = true, message = "Holiday Updated successfully", });
                    }
                    else
                    {
                        return BadRequest();
                    }
                }
                else
                {
                    var result = await _holidayService.AddHoliday(inputDTO);

                    if (result != null)
                    {
                        return Ok(new { success = true, message = "Holiday created successfully", });
                    }
                    else
                    {
                        return BadRequest();
                    }
                }
            }
            catch (Exception e)
            {
                return BadRequest(e);
            }

        }

        [HttpGet("GetForDashboard")]
        public async Task<IActionResult> GetForDashboard()
        {
            var holidays = await _holidayService.getHolidayForDashboard();
            return Ok(holidays);
        }
    }

   
}
