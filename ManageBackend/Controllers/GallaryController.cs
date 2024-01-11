using ManageBackend.Services.Gallary;
using ManageBackend.Services.Gallary.DTO;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ManageBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class GallaryController : ControllerBase
    {
        private readonly IGallaryService _service;
        public GallaryController(IGallaryService service)
        {
            _service = service;
        }


        [HttpGet]
     
        public async Task<IActionResult> GetByFilter()
        {

            return Ok(await _service.getAllGallarys());
        }

        [HttpGet]
        [Route("getById/{Id}")]
        public async Task<IActionResult> GetById(int Id)
        {
            var gallary = await _service.GetById(Id);
            if(gallary != null)
            {
                return Ok(await _service.GetById(Id));
            }
            else
            {
                return NotFound();
            }
        }


        [HttpPost]
        [Route("InsertUpdate")]
        public async Task<IActionResult> InsertUpdate(GallaryBasicDTO inputDTO)
        {
            if(inputDTO.Id == 0)
            {
               await _service.Create(inputDTO);
               return Ok(new { success = true, message = "Gallary Image Uploaded successfully", });
            }
            else
            {
               var gallary = await _service.Update(inputDTO);
                if(gallary != null)
                {
                    return Ok(new { success = true, message = "Gallary Image Updated successfully", });
                }
                else
                {
                    return NotFound();
                }
               
            }

        }

        [HttpDelete]
        [Route("delete")]
        public async Task<IActionResult> Delete(int id)
        {
            var gallary = await _service.Delete(id);
            if (gallary)
            {
                return Ok(new { success = true, message = "Gallary Image Deleted successfully" });
            }
            else
            {
                return NotFound();
            }

        }
    }
}
