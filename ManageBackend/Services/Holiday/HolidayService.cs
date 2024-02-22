using DocumentFormat.OpenXml.Office2010.ExcelAc;
using ManageBackend.Models;
using Microsoft.EntityFrameworkCore;

namespace ManageBackend.Services.Holiday
{
    public class HolidayService : IHolidayService
    {
        private readonly Sem6DbContext _context;
        public HolidayService(Sem6DbContext context)
        {
            _context = context;
        }

        public async Task<List<ManageBackend.Models.Holiday>> getAllHoliday()
        {
            var holidays = await _context.Holidays.ToListAsync();
            return holidays;
        }

        public async Task<ManageBackend.Models.Holiday> getSingleHoliday(int holidayId)
        {
            var holiday = await _context.Holidays.Where(h => h.Id == holidayId).FirstOrDefaultAsync();
            return holiday; 
        }

        public async Task<Boolean> DeleteSingleHoliday(int holidayId)
        {
            var holiday = await _context.Holidays.Where(h => h.Id == holidayId).FirstOrDefaultAsync();
            if (holiday != null)
            {
               _context.Remove(holiday);
               await _context.SaveChangesAsync();
               return true;
            }
            else
            {
                return false;
            }
        }

        public async Task<ManageBackend.Models.Holiday> AddHoliday(ManageBackend.Models.Holiday inputdto)
        {
            inputdto.CreatedDate = DateTime.Now;
            inputdto.StartDate = inputdto.StartDate.Value.AddDays(1);
            inputdto.EndDate = inputdto.EndDate != null ? inputdto.EndDate.Value.AddDays(1) : null;
            await _context.AddAsync(inputdto);
            await _context.SaveChangesAsync();
            return inputdto;
        }

        public async Task<ManageBackend.Models.Holiday> UpdateHoliday(ManageBackend.Models.Holiday inputdto)
        {
            var holiday = await _context.Holidays.Where(h => h.Id == inputdto.Id).AsNoTracking().FirstOrDefaultAsync();
            if(holiday != null)
            {
                if(holiday.EndDate == null)
                {
                    inputdto.EndDate = inputdto.EndDate != null ? inputdto.EndDate.Value.AddDays(1) : null;
                }
                 _context.Update(inputdto);
                await _context.SaveChangesAsync();
                return inputdto;
            }
            else
            {
                return null;
            }
        }

        public async Task<List<ManageBackend.Models.Holiday>> getHolidayForDashboard()
        {
            var holidays = await _context.Holidays.Where(h => h.StartDate.Value.Month == DateTime.Now.Month && h.StartDate.Value.Year == DateTime.Now.Year).ToListAsync();
            return holidays;
        }


    }
}
