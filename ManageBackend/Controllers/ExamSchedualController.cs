using ManageBackend.Services.ExamShedual;
using ManageBackend.Services.ExamShedual.DTO;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ManageBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ExamSchedualController : ControllerBase
    {
        private readonly IExamShedualService _service;
        public ExamSchedualController(IExamShedualService service)
        {
            _service = service;
        }


        [HttpPost]
        [Route("InsertUpdate")]
        public async Task<IActionResult> InsertUpdate([FromBody]ExamSchedualBasicDTO examDto)
        {
           if(examDto.Id == 0)
            {
                var result = await _service.AddExamSchedual(examDto);
                if (result != null)
                {
                    return Ok(new { success = true, message = "Exam Shedual created successfully", });
                }
                else
                {
                    return BadRequest("Exam Schedual Not Created");
                }
            }
            else
            {
                var result = await _service.UpdateSchedual(examDto);
                if (result != null)
                {
                    return Ok(new { success = true, message = "Exam Shedual Updated successfully", });
                }
                else
                {
                    return BadRequest("Exam Schedual Not Created");
                }

            }
           
        }

        [HttpGet]
        public async Task<IActionResult> getAllSchedual()
        {
            return Ok(await _service.GetALLSchedual());
        }

        [HttpGet]
        [Route("getById/{shedualid}")]
        public async Task<IActionResult> getSchedual(int shedualid)
        {
            var SchedualData = await  _service.getSingleSChedual(shedualid);   
            if(SchedualData != null)
            {
                return Ok(SchedualData);
            }
            else
            {
                return NotFound();
            }
        }

        [HttpGet]
        [Route("GetAllAttechmentsBySchedualID/{SchedualId}")]
        public async Task<IActionResult> GetAllAttechmentsBySchedualID(int SchedualId)
        {
            var Attechments = await _service.getAllExamSchedualAttechments(SchedualId);
            return Ok(Attechments);
        }

        [HttpPost]
        [Route("InsertUpdateAttechments")]
        public async Task<IActionResult> InsertUpdateAttechments(ExamSchedualAttechemntDTO inputdto) 
        {
           if(inputdto.Id == 0)
            {
              var attechments = await _service.CreateExamScedualAttechment(inputdto);
              if(attechments != null)
                {
                    return Ok(new { success = true, message = "Exam Shedual Attechments Created successfully", });
                }
                else
                {
                    return BadRequest("Exam Schedual Attechment Not Created");
                }
            }
            else
            {
                var attechments = await _service.UpdateExamScedualAttechment(inputdto);
                if(attechments != null)
                {
                    return Ok(new { success = true, message = "Exam Shedual Attechments Updated successfully", });
                }
                else
                {
                    return BadRequest("Exam Schedual Attechment Updated");
                }
            }
        }
    }
}
