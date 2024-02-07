using ManageBackend.Models;
using ManageBackend.Services.Teachers.DTO;
using ManageBackend.Services.Users.DTO;

namespace ManageBackend.Services.Teachers
{
    public interface ITeacherService
    { 
        public Task<TeacherBasicDTO> Create(TeacherDTO techcherobj);
        public Task<TeacherAttechment> createAttechment(TeacherAttechment obj, int teacherId);

        public Task<TeacherBasicDTO> GetById(int Id);
        public Task<TeacherAttechment> GetByIdAttachment(int id);

        public Task<TeacherBasicDTO> Update(TeacherDTO teacherobj);

        public Task<bool> Teacherdelete(int id);
        public Task<List<ManageBackend.Models.Teacher>> GetAllTeachers(int? standID);
    }
}
