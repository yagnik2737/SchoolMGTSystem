
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Wordprocessing;
using ManageBackend.Services.Results;
using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;
using System.Text.RegularExpressions;


namespace ManageBackend.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ResultController : ControllerBase
{
    private readonly IResultService _resultSer;

    public ResultController(IResultService resSer)
    {
        _resultSer = resSer;
    }

    

    [HttpGet]
    [Route("getResultPdf")]
    public async Task<IActionResult> Get(int SchedualId , int StudenId , int StdID )
    {
        try
        {
            var res = await _resultSer.getResultPDF(SchedualId , StudenId, StdID);
            return Ok(res);
        }
        catch (Exception ex)
        {
            return Ok( new { success = false, message = "Some Error Occure While Generte Result by system" });
        }
    }

    [HttpPost]
    [Route("InsertUpdateResultMarks")]
    public async Task<IActionResult> InsertUpdateResultMarks([FromBody] ManageBackend.Models.StudentResultMap inputdto)
    {
        var result = await _resultSer.InsertUpdateResultMarks(inputdto);
        if (result)
        {
            return Ok(new { success = true, message = "Result Configration Saved successfully", });
        }
        else
        {
            return BadRequest();
        }
    }

    [HttpGet]
    [Route("GetResultForGrid")]
    public async Task<IActionResult> GetResultForGrid()
    {
        var results = await _resultSer.getResultForGrid();
        return Ok(results);
    }

    [HttpPost]
    [Route("InsertUpdateResult")]
    public async Task<IActionResult> InsertUpdateResult([FromBody] List<ManageBackend.Models.Result> results)
    {
        await _resultSer.InsertUpdateResult(results);
        return Ok();
    }

    [HttpGet]
    [Route("GetResultMarks")]
    public async Task<IActionResult> GetResultMarks([FromQuery] int StdId , [FromQuery] int SchedualId)
    {
        var Marsks = await _resultSer.GetResultMarks(StdId, SchedualId);
        if (Marsks != null)
        {
            return Ok(Marsks);
        }
        else
        {
            return BadRequest();
        }
    }

    [HttpGet]
    [Route("GetAllResults")]
    public async Task<IActionResult> GetAllResults(int stdId ,int SchedualID , int TotalMarks)
    {
        var results = await _resultSer.GetAllStudentResult(stdId, SchedualID , TotalMarks);
        return Ok(results);
    }

   


}
