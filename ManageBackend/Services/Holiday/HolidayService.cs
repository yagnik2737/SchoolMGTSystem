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
            await _context.AddAsync(inputdto);
            await _context.SaveChangesAsync();
            return inputdto;
        }

        public async Task<ManageBackend.Models.Holiday> UpdateHoliday(ManageBackend.Models.Holiday inputdto)
        {
            var holiday = await _context.Holidays.Where(h => h.Id == inputdto.Id).FirstOrDefaultAsync();
            if(holiday != null)
            {
                 _context.Update(inputdto);
                await _context.SaveChangesAsync();
                return inputdto;
            }
            else
            {
                return null;
            }
        }
    }
}
