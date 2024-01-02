using AutoMapper;
using ManageBackend.Models;
using ManageBackend.Services.Subjects.DTO;
using Microsoft.AspNetCore.Authentication;
using Microsoft.EntityFrameworkCore;

namespace ManageBackend.Services.Subjects
{
    public class SubjectService:ISubjectService
    {
    //    private readonly Sem6DbContext _context;
    //    private readonly IMapper _mapper;
    //    public SubjectService(Sem6DbContext context , IMapper mapper)
    //    {
    //        _mapper = mapper;
    //        _context = context;
    //    }

    //    public async Task<List<subjectDto>> GetAllSubject()
    //    {
    //        List<subjectDto> outputDTO = new List<subjectDto>();
    //        outputDTO = (from Sub in _context.Subjects
    //                     join US in _context.Users on Sub.ModifiedById equals (int)US.Id into JUS
    //                     from US in JUS.DefaultIfEmpty()

    //                     select new subjectDto()
    //                     {
    //                         Id = Sub.Id,
    //                         Name = Sub.Name,
    //                         Stadndards = Sub.Stadndards,
    //                         IsActive = Sub.IsActive == null ? Sub.IsActive == false : Sub.IsActive,
    //                         ModifiedDate = Sub.ModifiedDate,
    //                         ModifiedBy = US.FirstName + ' ' + US.LastName,
    //                     }).ToList();
    //        return outputDTO;
    //    }

    //    public async Task<List<SubjectBasicDTO>> GetSubject()
    //    {
    //        List<SubjectBasicDTO> outputDTO = new List<SubjectBasicDTO>();
    //        outputDTO = (from Sub in _context.Subjects

    //                     select new SubjectBasicDTO()
    //                     {
    //                         Id = Sub.Id,
    //                         Name = Sub.Name,
    //                         Stadndards = Sub.Stadndards
    //                     }).Distinct().ToList();

    //        return outputDTO;
    //    }

    //    public async Task<List<SubjectBasicDTO>> GetSubjectbyStandId(int standId)
    //    {
    //        List<SubjectBasicDTO> outputDTO = new List<SubjectBasicDTO>();
    //        outputDTO = (from Sub in _context.Subjects

    //                     select new SubjectBasicDTO()
    //                     {
    //                         Id = Sub.Id,
    //                         Name = Sub.Name,
    //                         Stadndards = Sub.Stadndards
    //                     }).Distinct().ToList();

    //        outputDTO = outputDTO.Where(a => a.Stadndards.Split(',').Any(a => a == standId.ToString())).ToList();
    //        return outputDTO;
    //    }



    //    public async Task<SubjectBasicDTO> GetById(long Id)
    //    {
    //        var result = await _context.Subjects.Where(flt => flt.Id == Id).FirstOrDefaultAsync();
    //        if (result.IsActive == null)
    //        {
    //            result.IsActive = false;
    //        }
    //        var mapper = _mapper.Map<SubjectBasicDTO>(result);

    //        return mapper;

    //    }
    //    public async Task<SubjectBasicDTO> Create(SubjectBasicDTO inputDTO)
    //    {
    //        var entity = _mapper.Map<fast.domain.Models.Subjects>(inputDTO);
    //        _context.Subjects.Add(entity);
    //        _context.SaveChanges();

    //        return _mapper.Map<SubjectBasicDTO>(entity);
    //    }

    //    public async Task<SubjectBasicDTO> update(SubjectBasicDTO inputDTO)
    //    {
    //        var entity = _mapper.Map<fast.domain.Models.Subjects>(inputDTO);
    //        entity.ModifiedDate = DateTime.Now;
    //        _context.Subjects.Update(entity);
    //        _context.SaveChanges();

    //        return _mapper.Map<SubjectBasicDTO>(entity);
    //    }
    }
}
