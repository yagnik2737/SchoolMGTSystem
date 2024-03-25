
using Azure.Core.GeoJson;
using DocumentFormat.OpenXml.Drawing;
using DocumentFormat.OpenXml.InkML;
using DocumentFormat.OpenXml.Packaging;
using ManageBackend.Models;
using ManageBackend.Services.Subjects;
using Microsoft.AspNetCore.Components.Forms;
using Microsoft.EntityFrameworkCore;
using System.Reflection.Metadata;
using System.Security.Cryptography;
using System.Text.RegularExpressions;

namespace ManageBackend.Services.Results
{
    public class resultService : IResultService
    {
        private static string _pathLabReportTempDoc;

        public readonly Sem6DbContext _context;
        public readonly ISubjectService _subser;
        public resultService(Sem6DbContext context, ISubjectService subser)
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

        public async Task<dynamic> getResultPDF(int SchedualId, int studentId, int standardId)
        {
            try
            {
                using (var db = new Sem6DbContext())
                {
                    var subjects = await db.StudentResultMaps.Where(r => r.SchedualId == SchedualId && r.StdId == standardId).FirstOrDefaultAsync();
                    if (subjects != null && subjects.IsPublished == true)
                    {
                        var result = await(from res in db.Results.Where(s => s.StudentId == studentId && s.SchedualId == SchedualId)
                                      join stu in db.Students on res.StudentId equals stu.Id into student
                                      from stud in student.DefaultIfEmpty()
                                      join std in db.Standards on stud.StandardId equals std.Id into stda
                                      from standard in stda.DefaultIfEmpty()
                                      join sch in db.ExamSheduals on res.SchedualId equals sch.Id into sche
                                      from scheduals in sche.DefaultIfEmpty()
                                      select new
                                      {
                                          sname = stud.LastName + " " + stud.FirstName + " " + stud.MiddleName,
                                          std = standard.Name,
                                          rollno = stud.RollNo,
                                          div = stud.Div,
                                          duration = scheduals.StartDate.Value.ToString("dd") + " " + scheduals.StartDate.Value.ToString("MMM") + " To " + scheduals.EndDate.Value.ToString("dd") + " " + scheduals.EndDate.Value.ToString("MMM"),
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
                                      }).FirstOrDefaultAsync();


                        var subinfo = new
                        {
                            s1total = subjects.S1tmarks,
                            s2total = subjects.S2tmarks,
                            s3total = subjects.S3tmarks,
                            s4total = subjects.S4tmarks,
                            s5total = subjects.S5tmarks,
                            s6total = subjects.S6tmarks == null ? "" : subjects.S6tmarks,
                            s7total = subjects.S7tmarks == null ? "" : subjects.S7tmarks,
                            s1name = await getsubjectNameById(subjects.S1id, db),
                            s2name = await getsubjectNameById(subjects.S2id, db),
                            s3name = await getsubjectNameById(subjects.S3id, db),
                            s4name = await getsubjectNameById(subjects.S4id, db),
                            s5name = await getsubjectNameById(subjects.S5id, db),
                            s6name = await getsubjectNameById(subjects.S6id, db),
                            s7name = await getsubjectNameById(subjects.S7id, db),
                            sname = result.sname,
                            std = result.std,
                            rollno = result.rollno,
                            div = result.div,
                            duration = result.duration,
                            totalmarks = result.totalmarks,
                            obtainmarks = result.obtainmarks,
                            s1marks = await getsubjectNameById(subjects.S1id, db) == "" ? "" : result.s1marks.ToString(),
                            s2marks = await getsubjectNameById(subjects.S2id, db) == "" ? "" : result.s2marks.ToString(),
                            s3marks = await getsubjectNameById(subjects.S3id, db) == "" ? "" : result.s3marks.ToString(),
                            s4marks = await getsubjectNameById(subjects.S4id, db) == "" ? "" : result.s4marks.ToString(),
                            s5marks = await getsubjectNameById(subjects.S5id, db) == "" ? "" : result.s5marks.ToString(),
                            s6marks = await getsubjectNameById(subjects.S6id, db) == "" ? "" : result.s6marks.ToString(),
                            s7marks = await getsubjectNameById(subjects.S7id, db) == "" ? "" : result.s7marks.ToString(),
                            decison = result.decison,
                            percentage = result.decison.Trim().ToLower() == "fail" ? "-" : result.percentage != null ? Math.Round( (float)result.percentage , 2).ToString() : "" ,
                            grade = result.grade,
                        };

                        string Sourcefile = System.IO.Path.Combine(getPathLocalPrintLableDoc, "result" + ".docx");
                        string destinationFile = System.IO.Path.Combine(getPathLocalPrintLableDoc, "result2" + ".docx");
                        File.Copy(Sourcefile, destinationFile, true);
                       await SearchAndReplace(destinationFile, subinfo);

                        if (File.Exists(destinationFile))
                        {
                            // Check if the file is a Word document
                            if (destinationFile.EndsWith(".doc") || destinationFile.EndsWith(".docx"))
                            {
                                Spire.Doc.Document document = new Spire.Doc.Document();
                                document.LoadFromFile(destinationFile);
                                document.SaveToFile(System.IO.Path.Combine(getPathLocalPrintLableDoc, "result2" + ".pdf"), Spire.Doc.FileFormat.PDF);
                            }
                        }
                        var response = new
                        {
                            success = true,
                            document = "data:application/pdf;base64," + ConvertFileToBase64(System.IO.Path.Combine(getPathLocalPrintLableDoc, "result2" + ".pdf"))
                        };
                        File.Delete(System.IO.Path.Combine(getPathLocalPrintLableDoc, "result2" + ".pdf"));
                        File.Delete(System.IO.Path.Combine(getPathLocalPrintLableDoc, "result2" + ".docx"));
                        return response;
                    }
                    else
                    {
                        var response = new
                        {
                            success = false,
                            message = "Result Is Not Published By Authority"
                        };
                        return response;
                    }
                    return "";
                }
            }
            catch (Exception ex)
            {
                return new { success = false, message = "Some Error Occure While Generte Result by system" };
                throw ex;
            }
        }

        private static string ConvertFileToBase64(string filePath)
        {
            byte[] fileBytes = File.ReadAllBytes(filePath);
            return Convert.ToBase64String(fileBytes);
        }


        public async Task<dynamic> getResultForGrid()
        {
            var results = await (from res in _context.StudentResultMaps
                                 join std in _context.Standards on res.StdId equals std.Id into stand
                                 from standard in stand.DefaultIfEmpty()
                                 join Sch in _context.ExamSheduals on res.SchedualId equals Sch.Id into sche
                                 from schedual in sche.DefaultIfEmpty()
                                 join use in _context.Users on res.CreatedById equals use.Id into user
                                 from users in user.DefaultIfEmpty()
                                 select new
                                 {
                                     Id=res.Id,
                                     Schedual = schedual.Name,
                                     StdId = res.StdId ,
                                     SchedualId = res.SchedualId ,
                                     Standard = "Std :" + standard.Name,
                                     Duration = schedual.StartDate.Value.ToString("dd") + " " + schedual.StartDate.Value.ToString("MMM") + " To " + schedual.EndDate.Value.ToString("dd") + " " + schedual.EndDate.Value.ToString("MMM"),
                                     IsPublish = res.IsPublished,
                                     createdby = users.FirstName + " " + users.LastName
                                 }
                                 ).ToListAsync();
            return results;
        }

        public async Task<string> getsubjectNameById(int? Id, Sem6DbContext db)
        {
            var sname = "";
            var subject = await db.Subjects.Where(s => s.Id == Id).FirstOrDefaultAsync();
            if (subject != null)
            {
                sname = subject.Name;
            }
            return sname;
        }



        public async Task<bool> InsertUpdateResultMarks(StudentResultMap inputdto)
        {
            try
            {
                var ResultMarks = await _context.StudentResultMaps.Where(r => r.StdId == inputdto.StdId && r.SchedualId == inputdto.SchedualId).AsNoTracking().FirstOrDefaultAsync();
                if (ResultMarks != null)
                {
                    inputdto.CreatedById = ResultMarks.CreatedById;
                    inputdto.CreatedDate = ResultMarks.CreatedDate;
                    _context.StudentResultMaps.Update(inputdto);
                    await _context.SaveChangesAsync();
                    return true;
                }
                else
                {
                    inputdto.CreatedDate = DateTime.Now;
                    inputdto.UpdatedById = null;
                    await _context.AddAsync(inputdto);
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
            if (ResultMarks != null)
            {
                return ResultMarks;
            }
            else
            {
                var List = await _subser.GetSubjectbyStandId(stdId);
                var resmap = new
                {
                    Id = 0,
                    SchedualId = SchedualId,
                    StdId = stdId,
                    S1id = List.Count >= 1 ? List[0].Id : 0,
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

        public async Task<List<ManageBackend.Models.Result>> GetAllStudentResult(int StdId, int SchedualId, int Totalmarks)
        {
            var results = await (from s in _context.Students.Where(s => s.StandardId == StdId)
                                 join result in _context.Results on s.Id equals result.StudentId into DetfaultRes
                                 from res in DetfaultRes.DefaultIfEmpty()
                                 select new ManageBackend.Models.Result
                                 {
                                     ResultId = res.ResultId == null ? 0 : res.ResultId,
                                     StdId = StdId,
                                     StudentId = s.Id,
                                     SchedualId = SchedualId,
                                     M1 = res.M1 == null ? 0 : res.M1,
                                     M2 = res.M2 == null ? 0 : res.M2,
                                     M3 = res.M3 == null ? 0 : res.M3,
                                     M4 = res.M4 == null ? 0 : res.M4,
                                     M5 = res.M5 == null ? 0 : res.M5,
                                     M6 = res.M6 == null ? 0 : res.M6,
                                     M7 = res.M7 == null ? 0 : res.M7,
                                     TotalMarks = Totalmarks,
                                     ObtainMarks = res.ObtainMarks == null ? 0 : res.ObtainMarks,
                                     Grad = res.Grad == null ? "E" : res.Grad,
                                 }).ToListAsync();
            return results;
           
        }

        public async Task<bool> InsertUpdateResult(List<ManageBackend.Models.Result> ResultsList)
        {
            foreach (var item in ResultsList)
            {
                if (item.ResultId == 0)
                {
                    item.Persantage = item.Persantage != null ? (float)item.Persantage : null;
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

        static async Task<bool> SearchAndReplace(string document, Object? obj)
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

                var type = obj.GetType();
                foreach (var property in type.GetProperties())
                {
                    var value = property.GetValue(obj);
                    Regex regexText = new Regex(property.Name);
                    docText = regexText.Replace(docText, value.ToString());
                }


                using (StreamWriter sw = new StreamWriter(wordDoc.MainDocumentPart.GetStream(FileMode.Create)))
                {
                    await sw.WriteAsync(docText);
                }
                
                wordDoc.Save();
                return true;
            }
        }


    }
}
