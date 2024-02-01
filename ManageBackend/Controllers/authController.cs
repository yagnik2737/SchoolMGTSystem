using ManageBackend.helpers;
using ManageBackend.Services.auth;
using ManageBackend.Services.auth.DTO;
using ManageBackend.Services.Users;
using ManageBackend.Services.Users.DTO;
using Microsoft.AspNetCore.Mvc;


namespace ManageBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class authController : ControllerBase
    {
        private readonly IAuthService _authSer;
        public authController(IAuthService authservice)
        {
            _authSer = authservice;
        }

          [HttpPost]
          [Route("login")]
          public async Task<IActionResult> LoginUser([FromBody]AuthbasicDto authDetail)
          {
            try
            {
                var resObj = await _authSer.verifyUser(authDetail);
                return Ok(resObj);
            }catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
          }

        [HttpPost]
        [Route("changePassword")]
        public async Task<IActionResult> ChangePassword([FromBody]ChangePasswordDTO passwordDetail)
        {
            var resObj = await _authSer.ChangePassword(passwordDetail);
            return Ok(resObj);
        }
    }
}
