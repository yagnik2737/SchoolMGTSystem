using Azure.Core.GeoJson;
using DocumentFormat.OpenXml.Drawing;
using DocumentFormat.OpenXml.InkML;
using DocumentFormat.OpenXml.Packaging;
using ManageBackend.Models;
using ManageBackend.Services.Subjects;
using Microsoft.AspNetCore.Components.Forms;
using Microsoft.EntityFrameworkCore;
using System.Security.Cryptography;
using System.Text.RegularExpressions;

namespace ManageBackend.Services.Results
{
    public class resultService : IResultService
    {
        private static string _pathLabReportTempDoc;

        public readonly Sem6DbContext _context;
        public readonly ISubjectService _subser;
        public resultService(Sem6DbContext context , ISubjectService subser)
        {
            _subser = subser;
            _context = context;
        }

        public static string getPathLocalPrintLableDoc
        {
            get
            {
                if (_pathLabReportTempDoc == null)
                {
                    _pathLabReportTempDoc = System.IO.Path.Combine(AppContext.BaseDirectory, @"Documents\Result Formate");
                    if (Directory.Exists(_pathLabReportTempDoc) == false)
                        Directory.CreateDirectory(_pathLabReportTempDoc);
                }
                return _pathLabReportTempDoc;
            }
        }

        public async void getResultPDF(int SchedualId , int studentId , int standardId)
        {  
            var result = (from res in _context.Results.Where(s => s.StudentId == studentId && s.SchedualId == SchedualId)
                          join stu in _context.Students on res.StudentId equals stu.Id into student
                          from stud in student.DefaultIfEmpty()
                          join std in _context.Standards on stud.StandardId equals std.Id into stda
                          from standard in stda.DefaultIfEmpty()
                          join sch in _context.ExamSheduals on res.SchedualId equals sch.Id into sche
                          from scheduals in sche.DefaultIfEmpty()
                          select new
                          {
                              sname = stud.FirstName + stud.LastName + stud.MiddleName,
                              std = standard.Name,
                              rollno = stud.RollNo,
                              div = stud.Div,
                              duration = scheduals.StartDate.Value.Date + scheduals.StartDate.Value.ToString("MMMM") + " To " + scheduals.EndDate.Value.Date + scheduals.EndDate.Value.ToString("MMMM"),
                              totalmarks = res.TotalMarks,
                              obtainmarks = res.ObtainMarks,
                              s1marks = res.M1,
                              s2marks = res.M2,
                              s3marks = res.M3,
                              s4marks = res.M4,
                              s5marks = res.M5,
                              s6marks = res.M6,
                              s7marks = res.M7 == null ? "" : res.M7.ToString(),
                              decison = res.Decision,
                              percentage = res.Persantage,
                              grade = res.Grad
                          }).FirstOrDefault();


            var subjects = await _context.StudentResultMaps.Where(r => r.SchedualId == SchedualId && r.StdId == standardId).FirstOrDefaultAsync();
            var subinfo = new
            {
                s1total = subjects.S1tmarks,
                s2total = subjects.S2tmarks,
                s3total = subjects.S3tmarks,
                s4total = subjects.S4tmarks,
                s5total = subjects.S5tmarks,
                s6total = subjects.S6tmarks == null ? "" : subjects.S6tmarks,
                s7total = subjects.S7tmarks == null ? "" : subjects.S7tmarks,
                s1name = await getsubjectNameById(subjects.S1id),
                s2name = await getsubjectNameById(subjects.S2id),
                s3name = await getsubjectNameById(subjects.S3id),
                s4name = await getsubjectNameById(subjects.S4id),
                s5name = await getsubjectNameById(subjects.S5id),
                s6name = await getsubjectNameById(subjects.S6id),
                s7name = await getsubjectNameById(subjects.S7id)
            };

            setValueinWord(subinfo);
            setValueinWord(result);
        }

        public async Task<string> getsubjectNameById(int? Id)
        {
            var sname = "";
            var subject = await _context.Subjects.Where(s => s.Id == Id).FirstOrDefaultAsync();
            if(subject != null)
            {
                sname = subject.Name;
            }
            return sname;
        }

        public async void setValueinWord(Object? obj)
        {
            string Sourcefile = System.IO.Path.Combine(getPathLocalPrintLableDoc, "result" + ".docx");
            string destinationFile = System.IO.Path.Combine(getPathLocalPrintLableDoc, "result2" + ".docx");
            File.Copy(Sourcefile, destinationFile, true);
            var type = obj.GetType();
            foreach (var property in type.GetProperties())
            {
                var value = property.GetValue(obj);
                SearchAndReplace(destinationFile, property.Name, value.ToString());
            }
        }

        public async Task<bool> InsertUpdateResultMarks(StudentResultMap inputdto)
        {
            try
            {
                var ResultMarks = await _context.StudentResultMaps.Where(r => r.StdId == inputdto.StdId && r.SchedualId == inputdto.SchedualId).FirstOrDefaultAsync();
                if (ResultMarks != null)
                {
                    _context.StudentResultMaps.Update(inputdto);
                    await _context.SaveChangesAsync();
                    return true;
                }
                else
                {
                    inputdto.CreatedDate = DateTime.Now;
                    inputdto.UpdatedById = null;
                    _context.AddAsync(inputdto);
                    await _context.SaveChangesAsync();
                    return true;
                }
            }
            catch (Exception ex)
            {
                return false;
            }
        }

        public async Task<dynamic> GetResultMarks(int stdId, int SchedualId)
        {
            var ResultMarks = await _context.StudentResultMaps.Where(r => r.StdId == stdId && r.SchedualId == SchedualId).FirstOrDefaultAsync();
            if(ResultMarks != null)
            {
                return ResultMarks;
            }else
            {
            var List = await _subser.GetSubjectbyStandId(stdId);
                    var resmap = new
                    {
                        SchedualId = SchedualId,
                        StdId = stdId,
                        S1id = List.Count >= 1 ?  List[0].Id : 0,
                        S1tmarks = 0,
                        S2id = List.Count >= 2 ? List[1].Id : 0,
                        S2tmarks = 0,
                        S3id = List.Count >= 3 ? List[2].Id : 0,
                        S3tmarks = 0,
                        S4id = List.Count >= 4 ? List[3].Id : 0,
                        S4tmarks = 0,
                        S5id = List.Count >= 5 ? List[4].Id : 0,
                        S5tmarks = 0,
                        S6id = List.Count >= 6 ? List[5].Id : 0,
                        S6tmarks = 0,
                        S7id = List.Count >= 7 ? List[6].Id : 0,
                        S7tmarks = 0
                    };
                    return resmap;
            }
        }

        public async Task<List<ManageBackend.Models.Result>> GetAllStudentResult(int StdId, int SchedualId)
        {
            //var ResCount = await _context.Results.Where(r => r.ResultId == StdId && r.SchedualId == SchedualId).CountAsync();
            //if(ResCount > 0)
            //{
                var results = await (from s in _context.Students.Where(s => s.StandardId == StdId)
                               join result in _context.Results on s.Id equals result.StudentId into DetfaultRes
                               from res in DetfaultRes.DefaultIfEmpty()
                               select new ManageBackend.Models.Result
                               {
                                   ResultId = res.ResultId == null ? 0 : res.ResultId,
                                   StudentId = s.Id,
                                   SchedualId = SchedualId,
                                   M1 = res.M1 == null ? 0 : res.M1,
                                   M2 = res.M2 == null ? 0 : res.M2,
                                   M3 = res.M3 == null ? 0 : res.M3,
                                   M4 = res.M4 == null ? 0 : res.M4,
                                   M5 = res.M5 == null ? 0 : res.M5,
                                   M6 = res.M6 == null ? 0 : res.M6,
                                   M7 = res.M7 == null ? 0 : res.M7,
                                   TotalMarks = res.TotalMarks == null ? 0 : res.TotalMarks,
                                   ObtainMarks = res.ObtainMarks == null ? 0 : res.ObtainMarks,
                                   Grad = res.Grad == null ? "E" : res.Grad,
                               }).ToListAsync();
                return results;
            //}
            //else
            //{
            //    var results = (from s in _context.Students.Where(s => s.Id == StdId)
            //                   select new
            //                   {
            //                       ResultId = 0,
            //                       StudentId = s.Id,
            //                       SchedualId = SchedualId,
            //                       M1 = 0,
            //                       M2 = 0,
            //                       M3 = 0,
            //                       M4 = 0,
            //                       M5 = 0,
            //                       M6 = 0,
            //                       M7 = 0,
            //                       ObtainMarks = 0,
            //                       Grade = 0,
            //                   }).ToList();
            //    return results;
            //}  
        }

        public async Task<bool> InsertUpdateResult(List<ManageBackend.Models.Result> ResultsList)
        {
            foreach (var item in ResultsList)
            {
                if(item.ResultId == 0)
                {
                    _context.Results.AddAsync(item);
                    await _context.SaveChangesAsync();
                }
                else
                {
                    _context.Update(item);
                    await _context.SaveChangesAsync();
                }
            }
            return true;
        }

        static async void SearchAndReplace(string document , string ReplaceFrom , string ReplaceTo)
        {
            using (WordprocessingDocument wordDoc = WordprocessingDocument.Open(document, true))
            {
                string? docText = null;

                if (wordDoc.MainDocumentPart is null)
                {
                    throw new ArgumentNullException("MainDocumentPart and/or Body is null.");
                }

                using (StreamReader sr = new StreamReader(wordDoc.MainDocumentPart.GetStream()))
                {
                    docText = sr.ReadToEnd();
                }

                Regex regexText = new Regex("StudentName");
                docText = regexText.Replace(docText, "Hi Everyone!");

                using (StreamWriter sw = new StreamWriter(wordDoc.MainDocumentPart.GetStream(FileMode.Create)))
                {
                  await  sw.WriteAsync(docText);
                }
            }
        }


    }
}
