using ManageBackend.Services.Subjects;
using ManageBackend.Services.Subjects.DTO;
using Microsoft.AspNetCore.Http;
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
        [Route("create")]
        public async Task<IActionResult> Create(SubjectBasicDTO inputDTO)
        {
            return Ok(await _service.Create(inputDTO));
        }

        [HttpPost]
        [Route("update")]
        public async Task<IActionResult> update(SubjectBasicDTO inputDTO)
        {
            return Ok(await _service.update(inputDTO));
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
