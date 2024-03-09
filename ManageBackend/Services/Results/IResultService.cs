using ManageBackend.Models;

namespace ManageBackend.Services.Results
{
    public interface IResultService
    {
        public Task<bool> InsertUpdateResultMarks(StudentResultMap inputdto);
        public Task<dynamic> GetResultMarks(int stdId, int SchedualId);
        public Task<List<ManageBackend.Models.Result>> GetAllStudentResult(int StdId, int SchedualId , int TotalMarks);
        public Task<bool> InsertUpdateResult(List<ManageBackend.Models.Result> ResultsList);
        public Task<dynamic> getResultPDF(int SchedualId, int studentId, int standardId);
        public Task<dynamic> getResultForGrid();
    }
}
