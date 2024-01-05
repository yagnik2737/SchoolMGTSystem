using ManageBackend.Models;
using ManageBackend.Services.Users;
using ManageBackend.Services.Users.DTO;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Identity.Client;

namespace ManageBackend.Controllers
{
    [AllowAnonymous]
    [Route("api/users")]
    [ApiController]
    public class UserController : ControllerBase
    {

        private readonly IUesrService _userService;  
        public UserController(IUesrService service)
        {
            _userService = service;
        }

        //[HttpPost("RagisterUser")]
        //public async Task<IActionResult> RagisterUser([FromBody] Users userobj)
        //{
        //    userobj.CreatedAt = DateTime.Now;
        //    userobj.Password = BCrypt.Net.BCrypt.HashPassword(userobj.Password);
        //    if(userobj == null)
        //       return BadRequest();

        //    if(checkUserExist(userobj.Email))
        //         return BadRequest(new { message = "User Already Exist !!" });

        //    await _context.AddAsync(userobj);
        //    await _context.SaveChangesAsync();
        //    return Ok(new { message = "Register Successfully" });
        //}

        //[HttpPost("AuthanticateUser")]
        //public async Task<IActionResult> Authanticate([FromBody] Users userobj)
        //{
        //    if(userobj == null)
        //        return BadRequest();

        //    var user = await _context.Users.FirstOrDefaultAsync(x => x.Email == userobj.Email);
        //    if (user == null)
        //        return NotFound(new { message = "User not found!" });

        //    bool isPasswordvalid = BCrypt.Net.BCrypt.Verify(userobj.Password, user.Password);

        //    if(!isPasswordvalid)
        //        return BadRequest(new{ message = "User credential is Invalid"});
        //    else
        //    {
        //        var token = new jwtHandler(_configuration).generateToken(user);
        //        return Ok(new { message = "Login Success", Token = token });

        //    }
        //}

        //private bool checkUserExist(string email)
        //{
        //    return _context.Users.Where(u => u.Email == email).Any();
        //}
        
        [HttpGet]
        public async Task<IActionResult> getAllUser([FromQuery]int RoleId)
        {
            var users = await _userService.GetAllUsersbyFiter(RoleId);
            return Ok(users);
        }

      

        [HttpPost]
        [Route("InsertUpdate")]
        public async Task<IActionResult> InsertUpdate([FromBody] userDTO obj_data)
        {
            try
            {
                if (obj_data.userObj.Id > 0)
                {
                    var result = await _userService.Update(obj_data);

                    if (result != null)
                    {
                        return Ok(new { success = true, message = "User Updated successfully", });
                    }
                    else
                    {
                        return BadRequest();
                    }

                }
                else
                {
                    var result = await _userService.Create(obj_data);

                    if (result != null)
                    {
                        return Ok(new { success = true, message = "User created successfully", });
                    }
                    else
                    {
                        return BadRequest();
                    }
                }
            }catch(Exception e)
            {
                return BadRequest(e);
            }
           
        }

        [HttpGet]
        [Route("getById/{Id}")]
        public async Task<IActionResult> GetById(int Id)
        {
            var userObj = await _userService.GetById(Id);
            var attechmentobj = await _userService.GetByIdAttachment(Id);

            userDTO res_obj = new userDTO();
            res_obj.userObj = userObj;
            res_obj.attchmentObj = attechmentobj;

            if(userObj != null && attechmentobj != null)
            {
                return Ok(res_obj);
            }
            else
            {
                return BadRequest();
            }
           
        }

        [HttpGet]
        [Route("userSummary")]
        public async Task<IActionResult> userSummary()
        {
            var usersummary = await _userService.GetUserSummary();
            return Ok(usersummary);
        }

        [HttpDelete]
        public async Task<IActionResult> DeleteUser(int userId)
        {
            if (await _userService.userdelete(userId))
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
