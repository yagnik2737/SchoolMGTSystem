using ManageBackend.Models;

namespace ManageBackend.Services.Results
{
    public interface IResultService
    {
        public Task<bool> InsertUpdateResultMarks(StudentResultMap inputdto);
        public Task<ManageBackend.Models.StudentResultMap> GetResultMarks(int stdId, int SchedualId);
        public Task<List<ManageBackend.Models.Result>> GetAllStudentResult(int StdId, int SchedualId);
        public Task<bool> InsertUpdateResult(List<ManageBackend.Models.Result> ResultsList);
        public void getResultPDF(int SchedualId, int studentId, int standardId);
    }
}
