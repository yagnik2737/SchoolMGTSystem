using ManageBackend.Models;

namespace ManageBackend.Services.Teachers.DTO
{
    public class TeacherBasicDTO
    {
        public int Id { get; set; }

        public string FirstName { get; set; }

        public string LastName { get; set; }

        public string MiddleName { get; set; }

        public string EmailAddress { get; set; }

        public string PhoneNo { get; set; }

        public string StandardId { get; set; }

        public int? StateId { get; set; }

        public int? CityId { get; set; }

        public int? BloodGroupId { get; set; }

        public int? GenderId { get; set; }

        public int? Age { get; set; }

        public string Password { get; set; }

        public DateTime? BirthDate { get; set; }

        public bool? IsActive { get; set; }

        public int? CreatedById { get; set; }

        public string Address { get; set; }

        public int? PinCode { get; set; }

        public string Notes { get; set; }

        public string Img { get; set; }

        public string ByteImg { get; set; }

        public DateTime? JoiningDate { get; set; }

        public int? TeacherId { get; set; }

        public string SubId { get; set; }
    }

    public class TeacherDTO
    {
        public TeacherBasicDTO TeacherObj { get; set; }
        public TeacherAttechment attchmentObj { get; set; }
    }


}
