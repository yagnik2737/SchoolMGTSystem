using ManageBackend.Models;
using ManageBackend.Services.Standards.DTO;

namespace ManageBackend.Services.Standards
{
    public interface IStandardServicecs
    {
        public Task<List<Standard>> GetStandards();
        public Task<dynamic> GetRollNobyStandId(int standId);
        public Task<dynamic> GetStudentNamebyStandId(int standId, int RollNo);
        public Task<List<DashboardStandardDTO>> getStandardforCharts();
    }
}
