namespace ManageBackend.Services.Holiday
{
    public interface IHolidayService
    {
        public Task<List<ManageBackend.Models.Holiday>> getAllHoliday();

        public Task<ManageBackend.Models.Holiday> getSingleHoliday(int holidayId);
        public Task<Boolean> DeleteSingleHoliday(int holidayId);
        public Task<ManageBackend.Models.Holiday> AddHoliday(ManageBackend.Models.Holiday inputdto);
        public Task<ManageBackend.Models.Holiday> UpdateHoliday(ManageBackend.Models.Holiday inputdto);
        public Task<List<ManageBackend.Models.Holiday>> getHolidayForDashboard();
    }
}
