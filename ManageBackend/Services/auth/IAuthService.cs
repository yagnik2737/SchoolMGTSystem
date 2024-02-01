using ManageBackend.Services.auth.DTO;

namespace ManageBackend.Services.auth
{
    public interface IAuthService
    {
        public Task<AuthResDto> verifyUser(AuthbasicDto authDetail);
        public Task<changePasswordResDTO> ChangePassword(ChangePasswordDTO passwordDetail);
    }
}
