using AutoMapper;

using ManageBackend.Models;
using ManageBackend.Services.Users.DTO;
using Microsoft.EntityFrameworkCore;
using System.Net.Mail;

namespace ManageBackend.Services.Users
{
    public class Userservice:IUesrService
    {
        private readonly IMapper _mapper;
        private readonly Sem6DbContext _context;

        public Userservice(IMapper mapper, Sem6DbContext context)
        {
            _mapper = mapper;
            _context = context;
        }

     
        public async Task<UserBasicDTO> GetById(int Id)
        {
            var result = await _context.Users.Where(flt => flt.Id == Id).FirstOrDefaultAsync();
            if(result == null) {
             
                    throw new Exception("User Not Found");
            }
            else
            {

                var mapper = _mapper.Map<UserBasicDTO>(result);
                if (mapper.IsActive == null) { mapper.IsActive = false; }
                return mapper;
            }
          
        }

        public async Task<UserAttechment> GetByIdAttachment(int id)
        {
            var result = await _context.UserAttechments.Where(u => u.UserId == id).FirstOrDefaultAsync();
            return result;
        }

        public async Task<UserBasicDTO> Create(userDTO userdata)
        {
            var inputDTO = userdata.userObj;
            inputDTO.Password = "123456";
            inputDTO.JoiningDate = inputDTO.JoiningDate.Value.Date.AddDays(1);
            inputDTO.BirthDate = inputDTO.BirthDate.Value.Date.AddDays(1);
            inputDTO.Password = BCrypt.Net.BCrypt.HashPassword(inputDTO.Password);

            var entity = _mapper.Map<User>(inputDTO);
            entity.CreatedDate = DateTime.Now;
            entity.CreatedById = inputDTO.CreatedById;

           await _context.Users.AddAsync(entity);

           await _context.SaveChangesAsync();
           entity.EmpCode = "Adm-" + entity.Id.ToString();
            _context.Users.Update(entity);
            await _context.SaveChangesAsync();
            var attechmet = await createAttechment(userdata.attchmentObj, entity.Id);
            if(attechmet == null)
            {
                throw new Exception("Attechment Not Created");
            }
           return _mapper.Map<UserBasicDTO>(entity);
        }

        public async Task<UserAttechment> createAttechment(UserAttechment obj , int userId)
        {
            UserAttechment output = new UserAttechment();
            output.UserId = userId;
            output.FileName = obj.FileName == null ? "" : obj.FileName;
            output.FileData = obj.FileData == null ? "" : obj.FileData;
            output.CreatedDate = DateTime.Now;

            _context.UserAttechments.AddAsync(output);
            await _context.SaveChangesAsync();
            return output;
        }

       public async Task<List<UserViewDTO>> GetAllUsersbyFiter(int RoleId)
        {
            List<UserViewDTO> OutPutDTO = new List<UserViewDTO>();
            OutPutDTO = await (from US in _context.Users
                               join Rol in _context.Roles on US.RoleId equals Rol.Id
                               where (RoleId == 0
                                            || (RoleId == 1 && US.RoleId == 1)
                                            || (RoleId == 2 && US.RoleId == 2))

                               select new UserViewDTO()
                               {
                                   Id = US.Id,
                                   UserName = US.FirstName + " " + US.LastName,
                                   EmailAddress = US.EmailAddress,
                                   RoleName = Rol.Title,
                                   EmpCode = "VA01" + US.Id.ToString("000"),
                                   PhoneNo = US.PhoneNo,
                                   IsActive = (bool)US.IsActive ? US.IsActive : false,
                                   ImgUrl = US.ByteImg != null ? US.ByteImg : Enums.Defautimg.Admin,
                               }).ToListAsync();


            return OutPutDTO;
           
        }

    public async Task<UserBasicDTO> Update(userDTO userdata)
        {
            try
            {
                var inputDTO = userdata.userObj;

                var userEntity = await _context.Users.Where(x => x.Id == inputDTO.Id).AsNoTracking().FirstOrDefaultAsync();
                if (userEntity != null)
                {
                    var maper = _mapper.Map<UserBasicDTO,User>(inputDTO , userEntity);
                    maper.ModifiedDate = DateTime.Now;
                    maper.EmpCode = "VA01" + maper.Id.ToString("000");
                    _context.Users.Update(maper);
                    await _context.SaveChangesAsync();
                    var attechemnt =await UpdateAttechment(userdata.attchmentObj, maper.Id);
                    return _mapper.Map<UserBasicDTO>(maper);
                }
                else
                {
                    throw new Exception("User Not Found");
                }

            }catch(Exception ex)
            {
                throw new Exception(ex.Message);
            } 
        }

        public async Task<UserAttechment> UpdateAttechment(UserAttechment obj, int userId)
        {

            var attechments = _context.UserAttechments.Where(u => u.UserId == userId).FirstOrDefault();
            if(attechments != null)
            {
                attechments.FileName = obj.FileName == null ? "" : obj.FileName;
                attechments.FileData = obj.FileData == null ? "" : obj.FileData;
                 _context.UserAttechments.Update(attechments);
                await _context.SaveChangesAsync();
                return obj;
            }
            else
            {
                throw new Exception("Attechment not Updated");
            }
   
        }

        public async Task<UserSummaryDTO> GetUserSummary()
        {
            UserSummaryDTO userSummaryDTO = new UserSummaryDTO();
            userSummaryDTO.AllUser =await  _context.Users.Select(a => a.Id).CountAsync();
            userSummaryDTO.AdminUser = await _context.Users.Where(a => a.RoleId == 1).Select(a => a.Id).CountAsync();
            userSummaryDTO.ClerkCount = await _context.Users.Where(a => a.RoleId == 2 ).Select(a => a.Id).CountAsync();
            userSummaryDTO.StudentCount = await _context.Students.CountAsync();
            userSummaryDTO.TeacherCount = await _context.Teachers.CountAsync();
            userSummaryDTO.AllStaffCount = userSummaryDTO.AllUser + userSummaryDTO.TeacherCount + userSummaryDTO.StudentCount;
            //userSummaryDTO.PeonCount = _context.Staff.Where(a => a.RoleId == 5).Select(a => a.Id).Count();
            //userSummaryDTO.CleanerCount = _context.Staff.Where(a => a.RoleId == 6).Select(a => a.Id).Count();
            //userSummaryDTO.AllStaffCount = _context.Staff.Select(a => a.Id).Count();

            return userSummaryDTO;
        }


        public async Task<bool> userdelete(int id)
        {
            try
            {    
            var data =await  _context.Users.Where(a => a.Id == id).FirstOrDefaultAsync();
                if (data != null)
                {
                    _context.Users.Remove(data);
                    var Attachment = await _context.UserAttechments.Where(u => u.UserId == id).FirstOrDefaultAsync();
                    if (Attachment != null)
                    {
                        _context.UserAttechments.Remove(Attachment);
                        await _context.SaveChangesAsync();
                        return true;
                    }
                    else
                    {
                     throw new Exception("Attechment Not Found");
                    }


                } else {
                  throw new Exception("User Not Found");

                    }

           
            }
            catch (Exception ex)
            {
                return false;
            }
        }
    }
}
