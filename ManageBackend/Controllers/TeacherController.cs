using ManageBackend.Models;
using ManageBackend.Services.Teachers;
using ManageBackend.Services.Teachers.DTO;
using ManageBackend.Services.Users.DTO;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using static ManageBackend.Controllers.UserController;

namespace ManageBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TeacherController : ControllerBase
    {
        private readonly ITeacherService _teacherSer;
        public TeacherController(ITeacherService teacherSer)
        {
            _teacherSer = teacherSer;
        }

        public class TeacherDTO
        {
            public TeacherBasicDTO TeacherObj { get; set; }
            public TeacherAttechment attchmentObj { get; set; }
        }

        [HttpPost]
        [Route("create")]
        public async Task<IActionResult> Create([FromBody] TeacherDTO obj_data)
        {
            var result = await _teacherSer.Create(obj_data.TeacherObj);

            var res = await _teacherSer.createAttechment(obj_data.attchmentObj, result.Id);
            if (result != null && res != null)
            {
                return Ok(new { success = true, message = "Teacher created successfully", });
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
            var userObj = await _teacherSer.GetById(Id);
            var attechmentobj = await _teacherSer.GetByIdAttachment(Id);

            TeacherDTO res_obj = new TeacherDTO();
            res_obj.TeacherObj = userObj;
            res_obj.attchmentObj = attechmentobj;

            if (userObj != null && attechmentobj != null)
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
