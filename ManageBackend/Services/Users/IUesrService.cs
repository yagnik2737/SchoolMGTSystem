using ManageBackend.Models;
using ManageBackend.Services.Users.DTO;

namespace ManageBackend.Services.Users
{
    public interface IUesrService
    {
        //public Task<List<UserBasicDTO>> getByFilter(UserFilterDTO filterDTO);
        public Task<UserBasicDTO> Create(UserBasicDTO inputDTO);
        public Task<UserAttechment> createAttechment(UserAttechment obj, int userId);
        public Task<UserBasicDTO> GetById(int Id);
        public Task<UserAttechment> GetByIdAttachment(int id);
        public Task<List<UserBasicDTO>> GetAllUsers();
        //public Task<UserBasicDTO> Update(UserBasicDTO inputDTO);
        //public UserSummaryDTO GetUserSummary();
        //public bool UserDelete(long id);
        //public bool ValidateEmail(ValidationDTO validationDTO);
    }
}
