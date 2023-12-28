using AutoMapper;
using ManageBackend.Models;
using ManageBackend.Services.Teachers.DTO;
using ManageBackend.Services.Users.DTO;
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

        public async Task<TeacherBasicDTO> Create(TeacherBasicDTO inputDTO)
        {
            //inputDTO.JoiningDate = inputDTO.JoiningDate.Value.Date.AddDays(1);
            //inputDTO.BirthDate = inputDTO.BirthDate.Value.Date.AddDays(1);
            inputDTO.Password = BCrypt.Net.BCrypt.HashPassword(inputDTO.Password);
            var entity = _mapper.Map<Teacher>(inputDTO);
            entity.CreatedDate = DateTime.Now;
            await _context.Teachers.AddAsync(entity);
            await _context.SaveChangesAsync();
            return _mapper.Map<TeacherBasicDTO>(entity);
        }

        public async Task<TeacherAttechment> createAttechment(TeacherAttechment obj, int teacherId)
        {
            TeacherAttechment output = new TeacherAttechment();
            output.TeacherId = teacherId;
            output.FileName = obj.FileName;
            output.FileData = obj.FileData;
            output.CreatedDate = DateTime.Now;

            _context.TeacherAttechments.AddAsync(output);
            _context.SaveChanges();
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
    }
}
