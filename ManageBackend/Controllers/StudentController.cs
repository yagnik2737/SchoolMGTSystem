using ManageBackend.Models;
using ManageBackend.Services.Students;
using ManageBackend.Services.Students.DTO;
using ManageBackend.Services.Teachers.DTO;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ManageBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentController : ControllerBase
    {
        private readonly IStudentService _stuService;
        public StudentController(IStudentService stuService)
        {
            _stuService = stuService;
        }
             public class StudentDTO
        {
            public StudentBasicDTO StudnetObj { get; set; }
            public StudentAttechment attchmentObj { get; set; }
        }

        [HttpGet]
        [Route("getByFilter")]
        public async Task<IActionResult> getByFilter(int? StandId)
        {
            var StuObj = await _stuService.getByFilter(StandId);

            if (StuObj != null)
            {
                return Ok(StuObj);
            }
            else
            {
                return BadRequest();
            }
        }


        [HttpPost]
        [Route("create")]
        public async Task<IActionResult> Create([FromBody] StudentDTO obj_data)
        {
            var result = await _stuService.Create(obj_data.StudnetObj);

            var res = await _stuService.createAttechment(obj_data.attchmentObj, result.Id);
            if (result != null && res != null)
            {
                return Ok(new { success = true, message = "Student created successfully", });
            }
            else
            {
                return BadRequest();
            }
        }

        [HttpGet]
        [Route("getById/{Id}")]
        public async Task<IActionResult> GetById(int Id)
        {
            var StuObj = await _stuService.GetById(Id);
            var attechmentobj = await _stuService.GetByIdAttachment(Id);

            StudentDTO res_obj = new StudentDTO();
            res_obj.StudnetObj = StuObj;
            res_obj.attchmentObj = attechmentobj;

            if (StuObj != null && attechmentobj != null)
            {
                return Ok(res_obj);
            }
            else
            {
                return BadRequest();
            }
        }
    }
    
}
