using ManageBackend.Services.Subjects;
using ManageBackend.Services.Subjects.DTO;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;

namespace ManageBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SubjectController : ControllerBase
    {
        private readonly ISubjectService _service;
        public SubjectController(ISubjectService service)
        {
           _service = service;  
        }

        [HttpGet]
        [Route("getAllSubject")]
        public async Task<IActionResult> GetAllSubject()
        {
            return Ok(await _service.GetAllSubject());
        }

        [HttpGet]
        [Route("getById/{Id}")]
        public async Task<IActionResult> GetById(long Id)
        {
            return Ok(await _service.GetById(Id));
        }

        [HttpPost]
        [Route("InsertUpdate")]
        public async Task<IActionResult> InsertUpdate(SubjectBasicDTO inputDTO)
        {
            if(inputDTO.Id == 0)
            {
                var result = await _service.Create(inputDTO);
                if (result != null)
                {
                    return Ok(new { success = true, message = "Subject Created successfully", });
                }
                else
                {
                    return BadRequest();
                }
            }
            else
            {
                var result = await _service.update(inputDTO);
                if (result != null)
                {
                    return Ok(new { success = true, message = "Subject Updated successfully", });
                }
                else
                {
                    return BadRequest();
                }
            }
        }

        [HttpGet("getSubjectNameByCsv")]
        public async Task<IActionResult> getSubjectNameByCsv(string ids)
        {
            try
            {
                var obj = new { name = await _service.getSubjectNameByCsv(ids) };
                return Ok(obj);

            }catch (Exception ex)
            {
                return BadRequest();
            }
        }

        

        [HttpGet]
        [Route("getSubject")]
        public async Task<IActionResult> GetSubject()
        {
            return Ok(await _service.GetSubject());
        }

        [HttpGet]
        [Route("getSubjectbyStandId/{standId}")]
        public async Task<IActionResult> GetSubjectbyStdId(int standId)
        {
            return Ok(await _service.GetSubjectbyStandId(standId));
        }
    }


}
