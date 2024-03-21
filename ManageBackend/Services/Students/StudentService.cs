using AutoMapper;
using ManageBackend.Enums;
using ManageBackend.Models;
using ManageBackend.Services.Students.DTO;
using ManageBackend.Services.Users.DTO;
using Microsoft.AspNetCore.Components.Forms;
using Microsoft.EntityFrameworkCore;

namespace ManageBackend.Services.Students
{
    public class StudentService : IStudentService
    {
        private readonly IMapper _mapper;
        private readonly Sem6DbContext _context;
        public StudentService(IMapper mappper, Sem6DbContext context)
        {
            _mapper = mappper;
            _context = context;
        }

        public async Task<dynamic> getByFilter(int? standID)
        {
            try
            {
             dynamic OutPutDTO = new List<dynamic> ();
            OutPutDTO = await (from Stu in _context.Students.Where(a => (standID == null || a.StandardId == standID))
                               join stnd in _context.Standards on Stu.StandardId equals stnd.Id

                               select new 
                               {
                                   Id = Stu.Id,
                                   FirstName = Stu.FirstName + "    " + Stu.LastName + "    " + Stu.FatherName,
                                   Gender = Stu.GenderId.ToString(),
                                   EmailAddress = Stu.EmailAddress,
                                   RollNo = Stu.RollNo,
                                   PhoneNo = Stu.PhoneNo,
                                   Standard = stnd.Name,
                                   standardId = Stu.StandardId,
                                   Div = Stu.Div,
                                   IsActive = (bool)Stu.IsActive ? Stu.IsActive : false,
                                   Img = Stu.ByteImg != null ? Stu.ByteImg : Defautimg.Student,
                                   StuCode = "VS"+ stnd.Id.ToString("00") + Stu.Id.ToString("00000")

                               }).OrderBy(a => a.standardId).ThenBy(b => b.RollNo).ToListAsync();

            return OutPutDTO;
            }
            catch (Exception ex)
            {
                return null;
            }
        }

       

        public async Task<StudentBasicDTO> Create(StudentDTO studentData)
        {
            var inputDTO = studentData.StudentObj;
            inputDTO.JoiningDate = inputDTO.JoiningDate.Value.Date.AddDays(1);
            inputDTO.BirthDate = inputDTO.BirthDate.Value.Date.AddDays(1);
            inputDTO.Password = "123456";
            inputDTO.Password = BCrypt.Net.BCrypt.HashPassword(inputDTO.Password);
            var entity = _mapper.Map<Student>(inputDTO);

            // Roll NO Generate
            var RollNo = await _context.Students.Where(flt => flt.StandardId == inputDTO.StandardId).Select(s => s.RollNo).ToListAsync();

            if (RollNo != null && RollNo.Any())
            {
                int maxNo = RollNo.Max(a => a.Value);
                entity.RollNo = maxNo + 1;
            }
            else
            {
                entity.RollNo = 1;
            }
            entity.CreatedDate = DateTime.Now;
            await _context.Students.AddAsync(entity);
            await _context.SaveChangesAsync();
            var attechmet = await createAttechment(studentData.attchmentObj, entity.Id);
            if (attechmet == null)
            {
                return null;
            }
            
            return _mapper.Map<StudentBasicDTO>(entity);
        }

        public async Task<StudentAttechment> createAttechment(StudentAttechment obj, int sid)
        {
            StudentAttechment output = new StudentAttechment();
            output.StudId = sid;
            output.FileName = obj.FileName == null ? "" : obj.FileName;
            output.FileData = obj.FileData == null ? "" : obj.FileData;
            output.CreatedDate = DateTime.Now;

            _context.StudentAttechments.AddAsync(output);
            _context.SaveChanges();
            return output;
        }

        public async Task<StudentBasicDTO> Update(StudentDTO studentData)
        {
            try
            {
                var inputDTO = studentData.StudentObj;

                var userEntity = await _context.Students.Where(x => x.Id == inputDTO.Id).AsNoTracking().FirstOrDefaultAsync();
                if (userEntity != null)
                {
                    var maper = _mapper.Map<StudentBasicDTO, Student>(inputDTO, userEntity);
                    maper.ModifiedDate = DateTime.Now;
                    _context.Students.Update(maper);
                    await _context.SaveChangesAsync();
                    var attechemnt = await UpdateAttechment(studentData.attchmentObj, maper.Id);
                    return _mapper.Map<StudentBasicDTO>(maper);
                }
                else
                {
                    throw new Exception("User Not Found");
                }

            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
        }

        public async Task<StudentAttechment> UpdateAttechment(StudentAttechment obj, int StudentId)
        {

            var attechments = _context.StudentAttechments.Where(u => u.StudId == StudentId).FirstOrDefault();
            if (attechments != null)
            {
                attechments.FileName = obj.FileName == null ? "" : obj.FileName;
                attechments.FileData = obj.FileData == null ? "" : obj.FileData;
                _context.StudentAttechments.Update(attechments);
                await _context.SaveChangesAsync();
                return obj;
            }
            else
            {
                throw new Exception("Attechment not Updated");
            }

        }


        public async Task<StudentBasicDTO> GetById(int Id)
        {
            var result = await _context.Students.Where(s => s.Id == Id).FirstOrDefaultAsync();
            if(result == null)
            {
                throw new Exception("Student Not Found");
            }
            else
            {
                var mapper = _mapper.Map<StudentBasicDTO>(result);
                if (mapper.IsActive == null) { mapper.IsActive = false; }
                return mapper;
            }
           
        }

        public async Task<StudentAttechment> GetByIdAttachment(int id)
        {
            var result = await _context.StudentAttechments.Where(s => s.StudId == id).FirstOrDefaultAsync();
            return result;
        }

        public async Task<bool> Studentdelete(int id)
        {
            try
            {
                var data = await _context.Students.Where(a => a.Id == id).FirstOrDefaultAsync();
                if (data != null)
                {
                    _context.Students.Remove(data);
                    var Attachment = await _context.StudentAttechments.Where(u => u.StudId == id).FirstOrDefaultAsync();
                    if (Attachment != null)
                    {
                        _context.StudentAttechments.Remove(Attachment);
                        await _context.SaveChangesAsync();
                        return true;
                    }
                    else
                    {
                        throw new Exception("Attechment Not Found");
                    }
                }
                else
                {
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
