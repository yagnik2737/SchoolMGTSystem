using ManageBackend.Models;

namespace ManageBackend.Services.Users.DTO
{
    public class UserBasicDTO
    {
        public int Id { get; set; }

        public string FirstName { get; set; }

        public string LastName { get; set; }

        public string? MiddleName { get; set; }

        public string EmailAddress { get; set; }

        public string PhoneNo { get; set; }

        public int? StateId { get; set; }

        public int? CityId { get; set; }

        public int? BloodGroupId { get; set; }

        public int? GenderId { get; set; }

        public int? Age { get; set; }

        public string? Password { get; set; }

        public DateTime? BirthDate { get; set; }

        public bool? IsActive { get; set; }

        public string CreatedById { get; set; }

        public string Address { get; set; }

        public int? PinCode { get; set; }

        public string Notes { get; set; }

        public string Img { get; set; }

        public string ByteImg { get; set; }

        public DateTime? JoiningDate { get; set; }

        public string EmpCode { get; set; }

        public int RoleId { get; set; }
    }

    public class userDTO
    {
        public UserBasicDTO userObj { get; set; }
        public UserAttechment attchmentObj { get; set; }
    }


    public class UserViewDTO
    {
        public int Id { get; set; }
        public string ImgUrl { get; set; }
        public string UserName { get; set; }
        public string EmpCode { get; set; }
        public bool? IsActive { get; set; }
        public string EmailAddress { get; set; }
        public string RoleName { get; set; }
        public string PhoneNo { get; set; }

    }
}
