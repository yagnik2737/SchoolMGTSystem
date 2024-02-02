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

        [HttpGet]
        public async Task<IActionResult> getAllTeachers([FromQuery] int? StandId)
        {
            var teachers = await _teacherSer.GetAllTeachers(StandId);

            if (teachers != null)
            {
                return Ok(teachers);
            }
            else
            {
                return BadRequest();
            }
        }

        [HttpPost]
        [Route("InsertUpdate")]
        public async Task<IActionResult> Create([FromBody] TeacherDTO obj_data)
        {

            try
            {
                if (obj_data.TeacherObj.Id > 0)
                {
                    var result = await _teacherSer.Update(obj_data);

                    if (result != null)
                    {
                        return Ok(new { success = true, message = "Teacher Updated successfully", });
                    }
                    else
                    {
                        return BadRequest();
                    }

                }
                else
                {
                    var result = await _teacherSer.Create(obj_data);

                    if (result != null)
                    {
                        return Ok(new { success = true, message = "Teacher created successfully", });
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

        [HttpDelete]
        public async Task<IActionResult> DeleteTeacher([FromQuery]int teacherId)
        {
            if (await _teacherSer.Teacherdelete(teacherId))
            {
                return Ok(new { success = true });
            }
            else
            {
                return BadRequest();
            }
        }

    }

}
