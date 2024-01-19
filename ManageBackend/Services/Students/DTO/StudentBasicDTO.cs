using ManageBackend.Models;
using ManageBackend.Services.Users.DTO;

namespace ManageBackend.Services.Students.DTO
{
    public class StudentBasicDTO
    {
        public int Id { get; set; }

        public string FirstName { get; set; }

        public string LastName { get; set; }

        public string MiddleName { get; set; }

        public string EmailAddress { get; set; }

        public string PhoneNo { get; set; }

        public int? StandardId { get; set; }

        public int? RollNo { get; set; }

        public int? StateId { get; set; }

        public int? CityId { get; set; }

        public int? BloodGroupId { get; set; }

        public int? GenderId { get; set; }

        public int? Age { get; set; }

        public string Div { get; set; }

        public string Password { get; set; }

        public DateTime? BirthDate { get; set; }

        public bool? IsActive { get; set; }

        public int? CreatedById { get; set; }
        public string Address { get; set; }

        public int? PinCode { get; set; }

        public string Notes { get; set; }

        public string Img { get; set; }

        public string ByteImg { get; set; }

        public string FatherName { get; set; }

        public string MotherName { get; set; }

        public string FatherphoneNo { get; set; }

        public DateTime? JoiningDate { get; set; }
    }

    public class StudentDTO
    {
        public StudentBasicDTO StudentObj { get; set; }
        public StudentAttechment attchmentObj { get; set; }
    }
    public class studentOutputDTO
    {
        public int Id { get; set; }
        public string FirstName { get; set; }
        public string Gender { get; set; }
        public string EmailAddress { get; set; }
        public int? RollNo { get; set; }
        public string PhoneNo { get; set; }
        public string Standard { get; set; }
        public int? standardId { get; set; }
        public string Div { get; set; }
        public bool? IsActive { get; set; }
        public string? Img { get; set; }
    }

}
