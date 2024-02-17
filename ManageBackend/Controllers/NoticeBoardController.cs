using ManageBackend.Services.NoticeBoard;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ManageBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NoticeBoardController : ControllerBase
    {
        public readonly INoticeboardService _noticeboardService;
        public NoticeBoardController(INoticeboardService noticeboardService)
        {
            _noticeboardService = noticeboardService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllNoticeBoard()
        {
         var notice = await _noticeboardService.GetAllNotice();
         return Ok(notice);
        }

        [HttpGet("GetSingleNotice")]
        public async  Task<IActionResult> GetSingleNotice(int id) 
        {
          var notice = await _noticeboardService.GetSingleNoticeBoard(id); 
          if(notice == null)
            {
                return NotFound();
            }
            else
            {
                return Ok(notice);  
            }
           
        }

        [HttpDelete]
        public async Task<IActionResult> DeleteSingleNoticeBoard(int id)
        {
            var isDelete = await _noticeboardService.DeleteNotice(id);
            if (isDelete)
            {
              return Ok(new { success = true, message = "NoticeBoard Deleted successfully", });
            }
            else
            {
                return NotFound();
            }

        }

        [HttpPost("InsertUpdateNOtice")]
        public async Task<IActionResult> DeleteSingleNoticeBoard(ManageBackend.Models.NoticeBoard notice)
        {
            try
            {
                if (notice.Id > 0)
                {
                    var result = await _noticeboardService.updateNotice(notice);

                    if (result != null)
                    {
                        return Ok(new { success = true, message = "Notice Updated successfully", });
                    }
                    else
                    {
                        return BadRequest();
                    }

                }
                else
                {
                    var result = await _noticeboardService.AddNoticeBoard(notice);

                    if (result != null)
                    {
                        return Ok(new { success = true, message = "Notice created successfully", });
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
    }
}
