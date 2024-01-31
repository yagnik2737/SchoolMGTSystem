using DocumentFormat.OpenXml.Spreadsheet;
using ManageBackend.helpers;
using ManageBackend.Models;
using ManageBackend.Services.auth.DTO;
using Microsoft.AspNetCore.Components.Forms;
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

        public async Task<changePasswordResDTO> ChangePassword(ChangePasswordDTO passwordDetail)
        {
            var resObj = new changePasswordResDTO{
                massage = "There Is No Role Found",
                success = false
            };
            if (passwordDetail.roleId == 1 || passwordDetail.roleId == 2)
            {
                var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == passwordDetail.userId);
                if (user == null)
                {
                    resObj.massage = "User Not Found";
                    resObj.success = false;
                    return resObj;
                }
                else
                {
                    var ispassmatched = BCrypt.Net.BCrypt.Verify(passwordDetail.oldPassword, user.Password);
                    if (ispassmatched)
                    {
                        user.Password = BCrypt.Net.BCrypt.HashPassword(passwordDetail.newPassword);
                        _context.Users.Update(user);
                        await _context.SaveChangesAsync();
                        resObj.massage = "Password Changed Successfully";
                        resObj.success = true;
                        return resObj;
                    }
                    else
                    {
                        resObj.massage = "old Password Is Invalid";
                        resObj.success = false;
                        return resObj;
                    }

                }
            }
            else if (passwordDetail.roleId == 3)
            {
                var student = await _context.Students.FirstOrDefaultAsync(u => u.Id == passwordDetail.userId);
                if (student == null)
                {
                    resObj.massage = "User Not Found";
                    resObj.success = false;
                    return resObj;
                }
                else
                {
                    var ispassmatched = BCrypt.Net.BCrypt.Verify(passwordDetail.oldPassword, student.Password);
                    if (ispassmatched)
                    {
                        student.Password = BCrypt.Net.BCrypt.HashPassword(passwordDetail.newPassword);
                        _context.Students.Update(student);
                        await _context.SaveChangesAsync();
                        resObj.massage = "Password Changed Successfully";
                        resObj.success = true;
                        return resObj;
                    }
                    else
                    {
                        resObj.massage = "old Password Is Invalid";
                        resObj.success = false;
                        return resObj;
                    }
                }
            }
            else if (passwordDetail.roleId == 4)
            {
                var teacher = await _context.Teachers.FirstOrDefaultAsync(u => u.Id == passwordDetail.userId);
                if (teacher == null)
                {
                    resObj.massage = "User Not Found";
                    resObj.success = false;
                    return resObj;
                }
                else
                {
                    var ispassmatched = BCrypt.Net.BCrypt.Verify(passwordDetail.oldPassword, teacher.Password);
                    if (ispassmatched)
                    {
                        teacher.Password = BCrypt.Net.BCrypt.HashPassword(passwordDetail.newPassword);
                        _context.Teachers.Update(teacher);
                        await _context.SaveChangesAsync();
                        resObj.massage = "Password Changed Successfully";
                        resObj.success = true;
                        return resObj;
                    }
                    else
                    {
                        resObj.massage = "old Password Is Invalid";
                        resObj.success = false;
                        return resObj;
                    }
                }
            }
           return resObj;

        }
    }
}
