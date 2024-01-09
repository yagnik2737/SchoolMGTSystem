using ManageBackend.helpers;
using ManageBackend.Models;
using ManageBackend.Services.auth.DTO;
using Microsoft.EntityFrameworkCore;
using System.Net;

namespace ManageBackend.Services.auth
{
    public class AuthService:IAuthService
    {
        private readonly Sem6DbContext _context;
        private readonly IConfiguration _configuration;
        public AuthService(Sem6DbContext context , IConfiguration config)
        {
            _context = context;
            _configuration = config;    
        }

        public async Task<AuthResDto> verifyUser(AuthbasicDto authdetail)
        {
            var resObj = new AuthResDto();
            if (authdetail.roleId == 1 || authdetail.roleId == 2)
            {
                var user = await _context.Users.FirstOrDefaultAsync(u => u.EmailAddress == authdetail.username && u.RoleId == authdetail.roleId);
                if (user == null)
                {
                    throw new Exception("User not Found");
                }
                else
                {
                    var ispassmatched = BCrypt.Net.BCrypt.Verify(authdetail.password, user.Password);
                    if (ispassmatched)
                    {
                        resObj.roleid = user.RoleId;
                        resObj.role = user.RoleId == 1 ? "Admin" : "Clerk";
                        resObj.userName = user.FirstName +' '+ user.LastName;
                        resObj.UserId = user.Id.ToString();
                        resObj.email = user.EmailAddress;
                        resObj.imageurl = user.ByteImg;
                        resObj.success = true;
                        resObj.token = new jwtHandler(_configuration).generatetoken("Admin", user.EmailAddress, user.PhoneNo);
                    }
                    else
                    {
                        throw new Exception("user credential is invalid");
                    }

                }
            }
            else if (authdetail.roleId == 3)
            {
                var student = await _context.Students.FirstOrDefaultAsync(u => u.EmailAddress == authdetail.username);
                if (student == null)
                {
                    throw new Exception("User not Found");
                }
                else
                {
                    var ispassmatched = BCrypt.Net.BCrypt.Verify(authdetail.password, student.Password);
                    if (ispassmatched)
                    {
                        resObj.roleid = 3;
                        resObj.role = "Student";
                        resObj.userName = student.FirstName + ' '+student.LastName;
                        resObj.UserId = student.Id.ToString();
                        resObj.email = student.EmailAddress;
                        resObj.imageurl = student.ByteImg;
                        resObj.success = true;
                        resObj.token = new jwtHandler(_configuration).generatetoken("Admin", student.EmailAddress, student.PhoneNo);
                    }
                    else
                    {
                        throw new Exception("user credential is invalid");
                    }
                }
            }
            else if (authdetail.roleId == 4)
            {
                var teacher = await _context.Teachers.FirstOrDefaultAsync(u => u.EmailAddress == authdetail.username);
                if (teacher == null)
                {
                    throw new Exception("User not Found");
                }
                else
                {
                    var ispassmatched = BCrypt.Net.BCrypt.Verify(authdetail.password, teacher.Password);
                    if (ispassmatched)
                    {
                        resObj.roleid = 4;
                        resObj.role = "Teacher";
                        resObj.userName = teacher.FirstName + ' '+ teacher.LastName;
                        resObj.UserId = teacher.Id.ToString();
                        resObj.email = teacher.EmailAddress;
                        resObj.imageurl = teacher.ByteImg;
                        resObj.success = true;
                        resObj.token = new jwtHandler(_configuration).generatetoken("Admin", teacher.EmailAddress, teacher.PhoneNo);
                    }
                    else
                    {
                        throw new Exception("user credential is invalid");
                    }
                }
            }
            return resObj;
        }
    }
}
