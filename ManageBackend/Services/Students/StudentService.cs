using AutoMapper;
using ManageBackend.Models;
using ManageBackend.Services.Students.DTO;
using ManageBackend.Services.Teachers.DTO;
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

        public async Task<StudentBasicDTO> Create(StudentBasicDTO inputDTO)
        {
            //inputDTO.JoiningDate = inputDTO.JoiningDate.Value.Date.AddDays(1);
            //inputDTO.BirthDate = inputDTO.BirthDate.Value.Date.AddDays(1);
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
            return _mapper.Map<StudentBasicDTO>(entity);
        }

        public async Task<StudentAttechment> createAttechment(StudentAttechment obj, int sid)
        {
            StudentAttechment output = new StudentAttechment();
            output.StudId = sid;
            output.FileName = obj.FileName;
            output.FileData = obj.FileData;
            output.CreatedDate = DateTime.Now;

            _context.StudentAttechments.AddAsync(output);
            _context.SaveChanges();
            return output;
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

    }
}
