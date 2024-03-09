using AutoMapper;
using DocumentFormat.OpenXml.Office2010.Excel;
using ManageBackend.Models;
using ManageBackend.Services.ExamShedual.DTO;
using Microsoft.EntityFrameworkCore;

namespace ManageBackend.Services.ExamShedual
{
    public class ExamSchedualService:IExamShedualService
    {
        private readonly Sem6DbContext _context;
        private readonly IMapper _mapper;
        public ExamSchedualService(Sem6DbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<ExamSchedualBasicDTO> AddExamSchedual(ExamSchedualBasicDTO inputDTO)
        {
            inputDTO.StartDate = inputDTO.StartDate.Value.AddDays(1);
            inputDTO.EndDate = inputDTO.EndDate.Value.AddDays(1);   
            var entity = _mapper.Map<ManageBackend.Models.ExamShedual>(inputDTO);
            entity.CreatedDate = DateTime.Now;
            await _context.ExamSheduals.AddAsync(entity);
            await _context.SaveChangesAsync();  
            return _mapper.Map<ExamSchedualBasicDTO>(entity);
        }

        public async Task<ExamSchedualBasicDTO> UpdateSchedual(ExamSchedualBasicDTO inputdto)
        {
            var shedualdata = await _context.ExamSheduals.Where(e => e.Id == inputdto.Id).FirstOrDefaultAsync();
            if(shedualdata != null)
            {
                _mapper.Map<ExamSchedualBasicDTO,ManageBackend.Models.ExamShedual>(inputdto , shedualdata);
                _context.Entry(shedualdata).State = EntityState.Modified;
                await _context.SaveChangesAsync();
                return inputdto;
            }
            else
            {
                return null;
            }

        }


        public async Task<List<ManageBackend.Models.ExamShedual>> GetALLSchedual()
        {
         var scheduals = await _context.ExamSheduals.ToListAsync();   
      
          return scheduals;
        }


        public async Task<bool> DeleteExamSchedual(int SchedualId)
        {
            var isDeleteSubAttechmets = await DeleteAllExamSchedualAttechments(SchedualId);
            if(isDeleteSubAttechmets)
            {
                var examSchedual = await _context.ExamSheduals.Where(e => e.Id == SchedualId).FirstOrDefaultAsync();
                if(examSchedual != null)
                {
                    _context.ExamSheduals.Remove(examSchedual);
                    await _context.SaveChangesAsync();
                    return true;
                }
                else
                {
                    return false;
                }
             
            }else
            {
                return false;
            }

        }



        public async Task<bool> DeleteAllExamSchedualAttechments(int SchedualId)
        {
            var attechments = await _context.ExamShedualAttechements.Where(e => e.Id == SchedualId).ToListAsync();
            if(attechments != null && attechments.Any())
            {
                foreach (var item in attechments)
                {
                    _context.ExamShedualAttechements.Remove(item);
                    await _context.SaveChangesAsync();
                }
                return true;
            }else if (attechments.Count == 0 && attechments != null)
            {
                return true;
            }
            else
            {
                return false;
            }
        }


        public async Task<ManageBackend.Models.ExamShedual> getSingleSChedual(int SchedualID)
        {
            var schedual = await _context.ExamSheduals.Where(e => e.Id == SchedualID).FirstOrDefaultAsync();
            if (schedual != null)
            {
                return schedual;
            }
            else
            {
                return null;
            }
        }

        public async Task<ExamSchedualAttechemntDTO> CreateExamScedualAttechment(ExamSchedualAttechemntDTO inputdto)
        {
            var entity = _mapper.Map<ManageBackend.Models.ExamShedualAttechement>(inputdto);
            entity.CreatedDate = DateTime.Now;
            await _context.AddAsync(entity);
            await _context.SaveChangesAsync();
            return inputdto;
        }

        public async Task<ExamSchedualAttechemntDTO> UpdateExamScedualAttechment(ExamSchedualAttechemntDTO inputdto)
        {
            var entity = await _context.ExamShedualAttechements.Where(e => e.ShedualId == inputdto.ShedualId && e.StandardId == inputdto.StandardId).FirstOrDefaultAsync();

            if(entity != null) { 
             _mapper.Map<ExamSchedualAttechemntDTO,ManageBackend.Models.ExamShedualAttechement>(inputdto , entity);
             _context.Update(entity);
             await _context.SaveChangesAsync();
             return inputdto;
            }
            else
            {
                return null;
            }
        }

        public async Task<List<ExamSchedualAttechemntBasiDTO>> getAllExamSchedualAttechments(int ScedualId)
        {
           
            List<ExamSchedualAttechemntBasiDTO> attechment = new List<ExamSchedualAttechemntBasiDTO>();
            attechment = await (from attech in _context.ExamShedualAttechements

                                join std in _context.Standards on attech.StandardId equals std.Id
                                join user in _context.Users on attech.CreatedById equals user.Id
                                where attech.ShedualId == ScedualId
                                select new ExamSchedualAttechemntBasiDTO()
                                {
                                    Id = attech.Id,
                                    StandardId = attech.StandardId,
                                    CreatedById = attech.CreatedById,
                                    Standard = "std :" + std.Name,
                                    CreatedBy = user.FirstName + ' ' + user.LastName,
                                    AttechemetUrl = attech.AttechemetUrl,
                                    ShedualId = attech.ShedualId,
                                    createdDate = attech.CreatedDate
                                }).OrderBy(e => e.StandardId).ToListAsync();
            return attechment;                  
        }


        public async Task<ExamSchedualAttechemntDTO> DeleteExamSchedualAttechments(int Id)
        {
            var entity = await _context.ExamShedualAttechements.Where(x => x.Id == Id).FirstOrDefaultAsync(); 
            if(entity != null) {
                _context.ExamShedualAttechements.Remove(entity);
                await _context.SaveChangesAsync();
                return _mapper.Map<ExamSchedualAttechemntDTO>(entity);
            }
            else
            {
                return null;
            }
        }

        public async Task<dynamic> GetSchedualsByStandard(int studid)
        {
            try
            {
                var student = await _context.Students.Where(s => s.Id == studid).FirstOrDefaultAsync();
                var scheduals = await (from schmap in _context.ExamShedualAttechements.Where(s => s.StandardId == student.StandardId)
                                       join sche in _context.ExamSheduals on schmap.ShedualId equals sche.Id into sched
                                       from schedual in sched.DefaultIfEmpty()
                                       select new
                                       {
                                           SchedualId = schmap.ShedualId,
                                           SchedualName = schedual.Name,
                                           document = schmap.AttechemetUrl ,
                                           StdId = schmap.StandardId
                                       }
                                            ).ToListAsync();
                
                return scheduals;
            }
            catch (Exception ex)
            {
                return null;
            }
           
        }


    }
}
