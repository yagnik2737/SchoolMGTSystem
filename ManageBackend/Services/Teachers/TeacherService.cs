using AutoMapper;
using ManageBackend.Enums;
using ManageBackend.Models;
using ManageBackend.Services.Students.DTO;
using ManageBackend.Services.Teachers.DTO;
using ManageBackend.Services.Users.DTO;
using Microsoft.AspNetCore.Components.Forms;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Diagnostics.Eventing.Reader;

namespace ManageBackend.Services.Teachers
{
    public class TeacherService : ITeacherService
    {
        private readonly IMapper _mapper;
        private readonly Sem6DbContext _context;
        public TeacherService(IMapper mapper,Sem6DbContext context)
        {
            _mapper = mapper;
            _context = context; 
        }

        public async Task<TeacherBasicDTO> Create(TeacherDTO teacherdata)
        {
            var inputDTO = teacherdata.TeacherObj;
            inputDTO.JoiningDate = inputDTO.JoiningDate.Value.Date.AddDays(1);
            inputDTO.BirthDate = inputDTO.BirthDate.Value.Date.AddDays(1);
            inputDTO.Password = "123456";
            inputDTO.Password = BCrypt.Net.BCrypt.HashPassword(inputDTO.Password);
            var entity = _mapper.Map<Teacher>(inputDTO);
            entity.CreatedDate = DateTime.Now;
            await _context.Teachers.AddAsync(entity);
            await _context.SaveChangesAsync();
            var attechmet = await createAttechment(teacherdata.attchmentObj, entity.Id);
            if (attechmet == null)
            {
                throw new Exception("Attechment Not Created");
            }
            return _mapper.Map<TeacherBasicDTO>(entity);
        }

        public async Task<TeacherAttechment> createAttechment(TeacherAttechment obj, int teacherId)
        {
            TeacherAttechment output = new TeacherAttechment();
            output.TeacherId = teacherId;
            output.FileName = obj.FileName == null ? "" : obj.FileName;
            output.FileData = obj.FileData == null ? "" : obj.FileData;
            output.CreatedDate = DateTime.Now;

            await _context.TeacherAttechments.AddAsync(output);
            await _context.SaveChangesAsync();
            return output;
        }

        public async Task<TeacherBasicDTO> GetById(int Id)
        {
            var result = await _context.Teachers.Where(t => t.Id == Id).FirstOrDefaultAsync();
            
            if(result == null){
                throw new Exception("Teacher Not Found");
            }
            else{
                var mapper = _mapper.Map<TeacherBasicDTO>(result);
                if (mapper.IsActive == null) { mapper.IsActive = false; }
                return mapper;
            }  
        }

        public async Task<TeacherAttechment> GetByIdAttachment(int id)
        {
            var result = await _context.TeacherAttechments.Where(t => t.TeacherId == id).FirstOrDefaultAsync();
            return result;
        }

        public async Task<TeacherBasicDTO> Update(TeacherDTO teacherdata)
        {
            try
            {
                var inputDTO = teacherdata.TeacherObj;

                var userEntity = await _context.Teachers.Where(x => x.Id == inputDTO.Id).AsNoTracking().FirstOrDefaultAsync();
                if (userEntity != null)
                {
                    var maper = _mapper.Map<TeacherBasicDTO,Teacher>(inputDTO , userEntity);
                    maper.ModifiedDate = DateTime.Now;
                    _context.Teachers.Update(maper);
                    await _context.SaveChangesAsync();
                    var attechemnt = await UpdateAttechment(teacherdata.attchmentObj, maper.Id);
                    return _mapper.Map<TeacherBasicDTO>(maper);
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

        public async Task<TeacherAttechment> UpdateAttechment(TeacherAttechment obj, int teacherId)
        {

            var attechments = _context.TeacherAttechments.Where(u => u.TeacherId == teacherId).FirstOrDefault();
            if (attechments != null)
            {
                attechments.FileName = obj.FileName == null ? "" : obj.FileName;
                attechments.FileData = obj.FileData == null ? "" : obj.FileData;
                _context.TeacherAttechments.Update(attechments);
                await _context.SaveChangesAsync();
                return obj;
            }
            else
            {
                throw new Exception("Attechment not Updated");
            }

        }


        public async Task<bool> Teacherdelete(int id)
        {
            try
            {
                var data = await _context.Teachers.Where(a => a.Id == id).FirstOrDefaultAsync();
                if (data != null)
                {
                    _context.Teachers.Remove(data);
                    var Attachment = await _context.TeacherAttechments.Where(u => u.TeacherId == id).FirstOrDefaultAsync();
                    if (Attachment != null)
                    {
                        _context.TeacherAttechments.Remove(Attachment);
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


      
        public async Task<List<teacherOutputDTO>> GetAllTeachers(int? standID)
        {

            List<teacherOutputDTO> OutPutDTO = new List<teacherOutputDTO>();
            OutPutDTO = await (from tea in _context.Students.Where(a => (standID == null || a.StandardId == standID))
                               join stnd in _context.Standards on tea.StandardId equals stnd.Id

                               select new teacherOutputDTO()
                               {
                                   Id = tea.Id,
                                   FirstName = tea.FirstName + "    " + tea.LastName + "    " + tea.FatherName,
                                   EmailAddress = tea.EmailAddress,
                                   PhoneNo = tea.PhoneNo,
                                   standardId = tea.StandardId,
                                   IsActive = (bool)tea.IsActive ? tea.IsActive : false,
                                   Img = tea.ByteImg != null ? tea.ByteImg : Defautimg.Teacher,

                               }).OrderBy(a => a.standardId).ToListAsync();

            return OutPutDTO;
        }
    }


}
