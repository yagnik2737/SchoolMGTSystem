using ManageBackend.Models;
using ManageBackend.Services.Fees;
using ManageBackend.Services.Fees.DTO;
using Microsoft.AspNetCore.Components.Forms;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ManageBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FeesController : ControllerBase
    {
        private readonly Sem6DbContext _context;
        private readonly IFeesService _service;
        public FeesController(Sem6DbContext conrtext ,IFeesService service)
        {
            _context = conrtext;
            _service = service;
        }

        [HttpGet("ProcessPaymentRequest")]
        public async Task<IActionResult> ProcessRequestOrder(int amount)
        {
            var _marchantOrder = await _service.ProcessMerchantOrder(amount);
            return Ok( _marchantOrder);
        }

        [HttpPost("VerifyPayment")]
        public async Task<IActionResult> CompleteOrderProcess(paymentCompleteDTO inputobj)
        {
            try
            {
                bool PaymentMessage = await _service.CompleteOrderProcess(inputobj);
                if (PaymentMessage)
                {
                    return Ok(new { success = true, message = "Fees Paid Succesfully" });
                }
                else
                {
                    return Ok(new { success = false, message = "oops! , please Try Again...!" });
                }
            }catch(Exception ex)
            {
                return Ok(new { success = false, message = "oops! , please Try Again...!" });

            }

        }

        [HttpPost("InsertUpdateFeesAmount")]
        public async Task<IActionResult> AddFeesAmountPayment(ManageBackend.Models.FessAmount inputDTO)
        {
            try
            {
                var msg = await _service.InsertUpdateFeesAmount(inputDTO);
                if (msg != null)
                {
                    return Ok(new { success = true, message = msg });

                }
                else
                {
                    return Ok(new { success = false, message = "Fees Amount Not Saved. PLease Try Again" });
                }
            }
            catch(Exception ex)
            {
                    return Ok(new { success = false, message = "Fees Amount Not Saved. PLease Try Again" });
            }

        }

        [HttpGet("GetPaymentListByStudentId")]
        public async Task<IActionResult> GetPaymentListByStandardId(int StudentId)
        {
            var list = await _service.FeesPaymentByStudentId(StudentId);
            return Ok(list);
          
        }

        [HttpGet("GetAllFeesPayment")]
        public async Task<IActionResult> GetAllFeesPayment()
        {
            var list = await _service.AllFeesPaymentList();
            return Ok(list);
        }




        [HttpGet("AllFeesAmounts")]
        public async Task<IActionResult> GetAllFeesAMountList()
        {
            var list = await _service.getAllFeesAmount();
            return Ok(list);
        }

        [HttpGet("GetSingleAmount")]
        public async Task<IActionResult> GetSingleAmount(int AmountId)
        {
            var amountObj = await _service.getFeesAmountById(AmountId);
            return Ok(amountObj);
        }

        [HttpGet("GetReciptByPaymentId")]
        public async Task<IActionResult> GetReciptByPaymentId(int PaymentId)
        {
            var str = await _service.getReciptByPaymentId(PaymentId);
            return Ok(new {html = str });
        }

        [HttpPost("PayFeesByAdmin")]
        public async Task<IActionResult> GetReciptByPaymentId([FromBody]ManageBackend.Models.FeesPayment inputDTO)
        {
            var IsPay = await _service.PayFeesByAdmin(inputDTO);
            if (IsPay)
            {
                return Ok(new { success = true, message = "Fees Payed SuccessFully" });
            }
            else
            {
                return Ok(new { success = false, message = "Try Again , Fees not Payed" });
            }
        }

    }
}
