using AutoMapper;
using ManageBackend.Models;
using ManageBackend.Services.Area.DTO;
using ManageBackend.Services.ExamShedual.DTO;
using ManageBackend.Services.Gallary.DTO;
using ManageBackend.Services.NoticeBoard.DTO;
using ManageBackend.Services.Students.DTO;
using ManageBackend.Services.Subjects.DTO;
using ManageBackend.Services.Teachers.DTO;
using ManageBackend.Services.Users.DTO;

namespace ManageBackend.Automapper
{
    public class mapperConfig : Profile
    {
      public mapperConfig()
        {
            
            CreateMap<User, UserBasicDTO>().ReverseMap();
            CreateMap<Teacher , TeacherBasicDTO>().ReverseMap();
            CreateMap<Student , StudentBasicDTO>().ReverseMap();
            CreateMap<City , cityDTO>().ReverseMap();
            CreateMap<State, stateDTO>().ReverseMap();
            CreateMap<Subject , SubjectBasicDTO>().ReverseMap();
            CreateMap<Gallary , GallaryBasicDTO>().ReverseMap();
            CreateMap<ExamShedual, ExamSchedualBasicDTO>().ReverseMap();
            CreateMap<ExamSchedualAttechemntDTO, ExamShedualAttechement>().ReverseMap();
            CreateMap<NoticeBoard , NoticeboardBasicDTO>().ReverseMap();
        }

    }
}
