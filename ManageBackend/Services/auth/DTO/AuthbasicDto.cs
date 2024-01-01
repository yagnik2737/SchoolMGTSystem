namespace ManageBackend.Services.auth.DTO
{
    public class AuthbasicDto
    {
        public int roleId { get; set; }
        public string username { get; set; }
        public string password { get; set; }
    }

    public class AuthResDto
    {
        public string token { get; set; }
        public string email { get; set; }
        public string userName { get; set; }    
        public int roleid { get; set; }

        public string UserId { get; set; }    
        public string role { get; set; }
        public string imageurl { get; set; }

        public Boolean success { get; set; }
    }

}
