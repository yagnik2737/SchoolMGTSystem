using AutoMapper;
using ManageBackend.Models;
using ManageBackend.Services.Subjects.DTO;

using Microsoft.EntityFrameworkCore;

namespace ManageBackend.Services.Subjects
{
    public class SubjectService:ISubjectService
    {
        private readonly Sem6DbContext _context;
        private readonly IMapper _mapper;
        public SubjectService(Sem6DbContext context, IMapper mapper)
        {
            _mapper = mapper;
            _context = context;
        }

        public async Task<List<subjectDto>> GetAllSubject()
        {
            List<subjectDto> outputDTO = new List<subjectDto>();
            outputDTO = (from Sub in _context.Subjects
                         join US in _context.Users on Sub.ModifiedById equals US.Id into JUS
                         from US in JUS.DefaultIfEmpty()

                         select new subjectDto()
                         {
                             Id = Sub.Id,
                             Name = Sub.Name,
                             Standards = Sub.Standards,
                             IsActive = Sub.IsActive == null ? Sub.IsActive == false : Sub.IsActive,
                             ModifiedDate = Sub.ModifiedDate,
                             ModifiedBy = US.FirstName,
                         }).ToList();

            return outputDTO;
        }

        public async Task<List<SubjectstdDTO>> GetSubject()
        {
            List<SubjectstdDTO> outputDTO = new List<SubjectstdDTO>();
            outputDTO = (from Sub in _context.Subjects

                         select new SubjectstdDTO()
                         {
                             Id = Sub.Id,
                             Name = Sub.Name,
                             Standards = Sub.Standards
                         }).Distinct().ToList();

            return outputDTO;
        }

        public async Task<List<SubjectstdDTO>> GetSubjectbyStandId(int standId)
        {
            List<SubjectstdDTO> outputDTO = new List<SubjectstdDTO>();
            outputDTO = (from Sub in _context.Subjects

                         select new SubjectstdDTO()
                         {
                             Id = Sub.Id,
                             Name = Sub.Name,
                             Standards = Sub.Standards ,
                             TotalMarks = Sub.TotalMarks != null ? Sub.TotalMarks : 0
                         }).Distinct().ToList();

            outputDTO = outputDTO.Where(a => a.Standards.Split(',').Any(a => a == standId.ToString())).ToList();
            return outputDTO;
        }

        public async Task<string> getSubjectNameByCsv(string ids)
        {
            try
            {
                var subjectIds = ids.Split(',');
                var subjectName = "";
                foreach (var item in subjectIds)
                {
                    var subject = await _context.Subjects.Where(ar => ar.Id == Convert.ToInt32(item)).FirstOrDefaultAsync();
                    if (subject != null)
                    {
                        subjectName += subject.Name + ", ";
                    }
                }
                if (subjectName.Trim().EndsWith(","))
                {
                    subjectName = subjectName.Trim().Remove(subjectName.Length - 2,1);
                };
                return subjectName;

            }
            catch (Exception ex)
            {
                return null;
            }
        }

        public async Task<SubjectBasicDTO> GetById(long Id)
        {
            var result = await _context.Subjects.Where(flt => flt.Id == Id).FirstOrDefaultAsync();
            if (result.IsActive == null)
            {
                result.IsActive = false;
            }
            var mapper = _mapper.Map<SubjectBasicDTO>(result);
            return mapper;
        }

        public async Task<SubjectBasicDTO> Create(SubjectBasicDTO inputDTO)
        {
            var entity = _mapper.Map<Subject>(inputDTO);
            entity.CreatedDate = DateTime.Now;
            entity.ModifiedById = null;
            entity.ModifiedDate = null;
            _context.Subjects.Add(entity);
            _context.SaveChanges();

            return _mapper.Map<SubjectBasicDTO>(entity);
        }

        public async Task<SubjectBasicDTO> update(SubjectBasicDTO inputDTO)
        {
            var subjectentity = _context.Subjects.Where(s => s.Id == inputDTO.Id).FirstOrDefault();
            if (subjectentity != null)
            {
                var entity = _mapper.Map<SubjectBasicDTO,Subject>(inputDTO , subjectentity);
                entity.ModifiedDate = DateTime.Now;
                _context.Subjects.Update(entity);
                _context.SaveChanges();
                return _mapper.Map<SubjectBasicDTO>(entity);
            }
            else
            {
                throw new Exception("subject Not Found");
            }
            
        }

        public async Task<SubjectBasicDTO> Delete(int subId)
        {
            var entity = _context.Subjects.Where(s => s.Id == subId).FirstOrDefault();
            if(entity != null)
            {
                _context.Subjects.Remove(entity);
                await _context.SaveChangesAsync();
                return _mapper.Map<SubjectBasicDTO>(entity);
            }
            else
            {
                throw new Exception("User Not Found");
            }
        }
    }
}
