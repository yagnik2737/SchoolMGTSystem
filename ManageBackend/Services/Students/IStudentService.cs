using ManageBackend.Models;
using ManageBackend.Services.Students.DTO;
using ManageBackend.Services.Teachers.DTO;

namespace ManageBackend.Services.Students
{
    public interface IStudentService
    {
        public Task<StudentBasicDTO> Create(StudentBasicDTO inputDTO);
        public Task<StudentAttechment> createAttechment(StudentAttechment obj, int sid);
        public Task<List<studentOutputDTO>> getByFilter(int? standID);
        public Task<StudentBasicDTO> GetById(int Id);
        public Task<StudentAttechment> GetByIdAttachment(int id);
    }
}
