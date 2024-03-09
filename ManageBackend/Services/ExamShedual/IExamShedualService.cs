using ManageBackend.Models;
using ManageBackend.Services.ExamShedual.DTO;

namespace ManageBackend.Services.ExamShedual
{
    public interface IExamShedualService
    {
        public Task<ExamSchedualBasicDTO> AddExamSchedual(ExamSchedualBasicDTO inputDTO);

        public Task<ExamSchedualBasicDTO> UpdateSchedual(ExamSchedualBasicDTO inputdto);

        public Task<List<ManageBackend.Models.ExamShedual>> GetALLSchedual();

        public Task<ManageBackend.Models.ExamShedual> getSingleSChedual(int SchedualID);

        public Task<ExamSchedualAttechemntDTO> CreateExamScedualAttechment(ExamSchedualAttechemntDTO inputdto);

        public Task<ExamSchedualAttechemntDTO> UpdateExamScedualAttechment(ExamSchedualAttechemntDTO inputdto);

        public Task<List<ExamSchedualAttechemntBasiDTO>> getAllExamSchedualAttechments(int ScedualId);

        public Task<ExamSchedualAttechemntDTO> DeleteExamSchedualAttechments(int Id);

        public Task<bool> DeleteExamSchedual(int SchedualId);

        public Task<dynamic> GetSchedualsByStandard(int studId);
    }
}
