using AutoMapper;
using ManageBackend.Models;
using ManageBackend.Services.Users.DTO;
using Microsoft.EntityFrameworkCore;
using System.Reflection.Metadata.Ecma335;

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

        //    public async Task<List<UserBasicDTO>> getByFilter(UserFilterDTO filterDTO)
        //    {
        //        List<UserBasicDTO> OutPutDTO = new List<UserBasicDTO>();
        //        OutPutDTO = await (from US in _context.Users
        //                           join Rol in _context.Roles on US.RoleId equals Rol.Id
        //                           where (filterDTO.StatusId == (int)UserSummary.All
        //                                || (filterDTO.StatusId == (int)UserSummary.Admin && US.RoleId == (int)UserRole.Admin)
        //                                || (filterDTO.StatusId == (int)UserSummary.Clerk && US.RoleId == (int)UserRole.Clerk))

        //                           select new UserBasicDTO()
        //                           {
        //                               Id = US.Id,
        //                               FirstName = US.FirstName + "    " + US.LastName + "    " + US.MiddleName,
        //                               EmailAddress = US.EmailAddress,
        //                               Role = Rol.Title,
        //                               EmpCode = US.EmpCode,
        //                               PhoneNo = US.PhoneNo,
        //                               IsActive = (bool)US.IsActive ? US.IsActive : false,
        //                               Img = US.ByteImg != null ? "data:image/png;base64," + Convert.ToBase64String(US.ByteImg) : Defautimg.Admin,
        //                           }).ToListAsync();

        //        return OutPutDTO;
        //    }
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
        public async Task<UserBasicDTO> Create(UserBasicDTO inputDTO)
        {
            //inputDTO.JoiningDate = inputDTO.JoiningDate.Value.Date.AddDays(1);
            //inputDTO.BirthDate = inputDTO.BirthDate.Value.Date.AddDays(1);
            inputDTO.Password = BCrypt.Net.BCrypt.HashPassword(inputDTO.Password);

            var entity = _mapper.Map<User>(inputDTO);

            if (entity.EmpCode != null)
            {
                string str = entity.LastName.Substring(0, 3);
                entity.EmpCode = str + '-' + entity.EmpCode;
            }

            entity.CreatedDate = DateTime.Now;
            entity.CreatedById = inputDTO.CreatedById;

           await _context.Users.AddAsync(entity);
           await _context.SaveChangesAsync();
            return _mapper.Map<UserBasicDTO>(entity);
        }
        public async Task<UserAttechment> createAttechment(UserAttechment obj , int userId)
        {
            UserAttechment output = new UserAttechment();
            output.UserId = userId;
            output.FileName = obj.FileName;
            output.FileData = obj.FileData;
            output.CreatedDate = DateTime.Now;

            _context.UserAttechments.AddAsync(output);
            _context.SaveChanges();
            return output;
        }

        public async Task<List<UserBasicDTO>> GetAllUsers()
        {
            var user = await _context.Users.ToListAsync();
            return _mapper.Map<List<UserBasicDTO>>(user);
        }

        //    public async Task<UserBasicDTO> Update(UserBasicDTO inputDTO)
        //    {
        //        var userEntity = await _context.Users.Where(x => x.Id == inputDTO.Id).FirstOrDefaultAsync();


        //        if (inputDTO.UserAttechment != null)
        //        {
        //            var SRM =await _context.UserAttechments.Where(a => a.UserId == inputDTO.Id).ToListAsync();
        //            if (SRM.Count > 0)
        //            {
        //                _context.UserAttechments.RemoveRange(SRM);
        //                _context.SaveChanges();
        //            }
        //            UserAttechments output = new UserAttechments();
        //            output.UserId = inputDTO.Id;
        //            output.Path = inputDTO.UserAttechment;
        //            output.CreatedDate = DateTime.Now;

        //            _context.UserAttechments.Add(output);
        //            _context.SaveChanges();

        //        }
        //        var loginEntity = await _context.Logins.FirstOrDefaultAsync(x => x.UserId == inputDTO.Id);
        //        var mapped = _mapper.Map<UserBasicDTO, fast.domain.Models.User>(inputDTO, userEntity);
        //        mapped.ModifiedDate = DateTime.Now;
        //        if (inputDTO.Img.Contains(','))
        //            mapped.ByteImg = Convert.FromBase64String(inputDTO.Img.Split(',')[1]);
        //        else
        //            mapped.ByteImg = Convert.FromBase64String(inputDTO.Img);
        //        mapped.Img = null;

        //        _context.Users.Update(mapped);
        //        _context.SaveChanges();

        //        if(loginEntity != null)
        //        {
        //            if (inputDTO.Password != loginEntity.Password)
        //                loginEntity.Password = new PasswordHasher().HashPassword(inputDTO.Password.Trim());
        //            if (loginEntity.Username != inputDTO.EmailAddress)
        //                loginEntity.Username = inputDTO.EmailAddress;

        //            _context.Logins.Update(loginEntity);
        //            await _context.SaveChangesAsync();
        //        }


        //        return _mapper.Map<UserBasicDTO>(userEntity);
        //    }

        //    public UserSummaryDTO GetUserSummary()
        //    {
        //        UserSummaryDTO userSummaryDTO = new UserSummaryDTO();
        //        userSummaryDTO.AllUser=_context.Users.Select(a=>a.Id).Count();
        //        userSummaryDTO.AdminUser=_context.Users.Where(a=>a.RoleId==(int)UserRole.Admin).Select(a=>a.Id).Count();
        //        userSummaryDTO.ClerkCount=_context.Users.Where(a=>a.RoleId==(int)UserRole.Clerk).Select(a=>a.Id).Count();
        //        userSummaryDTO.PeonCount=_context.Staff.Where(a=>a.RoleId==(int)UserRole.Peon).Select(a=>a.Id).Count();
        //        userSummaryDTO.CleanerCount=_context.Staff.Where(a=>a.RoleId==(int)UserRole.Cleaner).Select(a=>a.Id).Count();
        //        userSummaryDTO.AllStaffCount=_context.Staff.Select(a=>a.Id).Count();

        //        return userSummaryDTO;
        //    }

        //    public bool UserDelete(long id)
        //    {
        //        var Data = _context.Users.Where(a => a.Id == id).FirstOrDefault();
        //        _context.Users.Remove(Data);
        //        _context.SaveChanges();
        //        return true;
        //    }
    }
}
