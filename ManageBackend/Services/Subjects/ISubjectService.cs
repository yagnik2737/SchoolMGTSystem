using ManageBackend.Services.Subjects.DTO;

namespace ManageBackend.Services.Subjects
{
    public interface ISubjectService
    {
        public Task<List<subjectDto>> GetAllSubject();
        public Task<List<SubjectstdDTO>> GetSubject();
        public Task<SubjectBasicDTO> GetById(long Id);
        public Task<SubjectBasicDTO> update(SubjectBasicDTO inputDTO);
        public Task<SubjectBasicDTO> Create(SubjectBasicDTO inputDTO);
        public Task<SubjectBasicDTO> Delete(int subId);
        public Task<List<SubjectstdDTO>> GetSubjectbyStandId(int standId);
        public Task<string> getSubjectNameByCsv(string ids);
    }
}
