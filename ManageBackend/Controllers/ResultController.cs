
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Wordprocessing;
using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;
using System.Text.RegularExpressions;


namespace ManageBackend.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ResultController : ControllerBase
{
    private static string _pathLabReportTempDoc;

    public static string getPathLocalPrintLableDoc
    {
        get
        {
            if (_pathLabReportTempDoc == null)
            {
                _pathLabReportTempDoc = Path.Combine(AppContext.BaseDirectory, @"Documents\Result Formate");
                if (Directory.Exists(_pathLabReportTempDoc) == false)
                    Directory.CreateDirectory(_pathLabReportTempDoc);
            }
            return _pathLabReportTempDoc;
        }
    }

    [HttpGet]
    [Route("getResult")]
    public IActionResult Get()
    {
        try
        {
            string Sourcefile = Path.Combine(getPathLocalPrintLableDoc, "result" + ".docx");
            string destinationFile = Path.Combine(getPathLocalPrintLableDoc, "result2" + ".docx");
            SearchAndReplace(Sourcefile);
            return Ok();
        }
        catch (Exception ex)
        {
            return Ok(ex);
        }
    }

    static void SearchAndReplace(string document)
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
                sw.Write(docText);
            }
        }
    }


}
