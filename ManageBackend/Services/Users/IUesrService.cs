using ManageBackend.Models;
using ManageBackend.Services.Users.DTO;

namespace ManageBackend.Services.Users
{
    public interface IUesrService
    {
        //public Task<List<UserBasicDTO>> getByFilter(UserFilterDTO filterDTO);
        public Task<UserBasicDTO> Create(userDTO inputDTO);
        public Task<UserAttechment> createAttechment(UserAttechment obj, int userId);
        public Task<UserBasicDTO> GetById(int Id);
        public Task<UserAttechment> GetByIdAttachment(int id);
        public Task<List<UserViewDTO>> GetAllUsersbyFiter(int roleId);
        public Task<UserBasicDTO> Update(userDTO inputDTO);
        public Task<UserSummaryDTO> GetUserSummary();
        public Task<bool> userdelete(int Id);
        //public bool ValidateEmail(ValidationDTO validationDTO);
    }
}
