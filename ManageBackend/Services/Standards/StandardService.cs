using ManageBackend.Models;
using ManageBackend.Utility;
using Microsoft.EntityFrameworkCore;

namespace ManageBackend.Services.Standards
{
    public class StandardService:IStandardServicecs
    {
        private readonly Sem6DbContext _context;
        public StandardService(Sem6DbContext context)
        {
            _context = context;
        }

        public async Task<List<Standard>> GetStandards()
        {
            List<Standard> OutPut = new List<Standard>();
            OutPut = await (from Std in _context.Standards
                            select new Standard()
                            {
                                Id = Std.Id,
                                Name = SystemUtility.DisplayFullName("Std: ", Std.Name),
                                CreatedDate = Std.CreatedDate,
                            }).ToListAsync();
            return OutPut;
        }

        public async Task<dynamic> GetRollNobyStandId(int standId)
        {
            var Output = await _context.Students.Where(a => a.StandardId == standId).Select(a => new { Id = a.RollNo, RollNo = "Roll # " + a.RollNo, stuId = a.Id }).OrderBy(a => a.Id).ToListAsync();
            return Output;
        }

        public async Task<dynamic> GetStudentNamebyStandId(int standId, int RollNo)
        {
            var Output = await _context.Students.Where(a => a.StandardId == standId && a.RollNo == RollNo).Select(a => a.FirstName + ' ' + a.LastName + ' ' + a.FatherName).ToListAsync();
            return Output;
        }

    }
}
