using DocumentFormat.OpenXml.Spreadsheet;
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
             

        [HttpGet]
        public async Task<IActionResult> getByFilter([FromQuery] int? StandId)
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
        [Route("InsertUpdate")]
        public async Task<IActionResult> InsertUpdate([FromBody] StudentDTO obj_data)
        {
            try
            {
                if (obj_data.StudentObj.Id > 0)
                {
                    var result = await _stuService.Update(obj_data);

                    if (result != null)
                    {
                        return Ok(new { success = true, message = "Student Updated successfully", });
                    }
                    else
                    {
                        return BadRequest();
                    }

                }
                else
                {
                    var result = await _stuService.Create(obj_data);

                    if (result != null)
                    {
                        return Ok(new { success = true, message = "Student created successfully", });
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
            var StuObj = await _stuService.GetById(Id);
            var attechmentobj = await _stuService.GetByIdAttachment(Id);

            StudentDTO res_obj = new StudentDTO();
            res_obj.StudentObj = StuObj;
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


        [HttpDelete]
        public async Task<IActionResult> StudentDelete([FromQuery]int StudentId)
        {
            if (await _stuService.Studentdelete(StudentId))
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

    
    

