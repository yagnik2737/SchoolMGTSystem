using DocumentFormat.OpenXml.Bibliography;
using DocumentFormat.OpenXml.Wordprocessing;
using ManageBackend.Models;
using ManageBackend.Services.Fees.DTO;
using ManageBackend.Utility;
using Microsoft.AspNetCore.Mvc.Razor;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Razorpay.Api;
using System.Drawing;

namespace ManageBackend.Services.Fees
{
    public class FeesService : IFeesService
    {
        private readonly Sem6DbContext _context;
        private readonly IConfiguration _configuration;
        private readonly string Key;
        private readonly string password;
        public FeesService(IConfiguration configuration, Sem6DbContext context)
        {
            _configuration = configuration;
            Key = _configuration.GetSection("RazorpaySetting").GetSection("Key").Value;
            password = _configuration.GetSection("RazorpaySetting").GetSection("PASSWORD").Value;
            _context = context;
        }

        public async Task<dynamic> ProcessMerchantOrder(int Amount)
        {
            try
            {

                // Generate random receipt number for order
                Random randomObj = new Random();
                string transactionId = randomObj.Next(10000000, 100000000).ToString();
                Razorpay.Api.RazorpayClient client = new Razorpay.Api.RazorpayClient(Key, password);
                Dictionary<string, object> options = new Dictionary<string, object>();
                options.Add("amount", Amount * 100);
                options.Add("receipt", transactionId);
                options.Add("currency", "INR");
                options.Add("payment_capture", "0"); // 1 - automatic  , 0 - manual
                //options.Add("Notes", "Test Payment of Merchant");
                var orderResponse = client.Order.Create(options);

                var obj = new
                {
                    amount = orderResponse["amount"].ToString(),
                    id = orderResponse["id"].ToString(),
                };
                return obj;
            }
            catch (Exception ex)
            {
                throw;
            }
        }
        public async Task<bool> CompleteOrderProcess(paymentCompleteDTO inputobj)
        {
            try
            {
                Razorpay.Api.RazorpayClient client = new Razorpay.Api.RazorpayClient(Key, password);
                Razorpay.Api.Payment payment = client.Payment.Fetch(inputobj.PaymentId);
                // This code is for capture the payment 
                Dictionary<string, object> options = new Dictionary<string, object>();
                options.Add("amount", payment.Attributes["amount"]);
                Razorpay.Api.Payment paymentCaptured = payment.Capture(options);
                string amt = paymentCaptured.Attributes["amount"];
                if (paymentCaptured.Attributes["status"] == "captured")
                {
                    var obj = new FeesPayment()
                    {
                        Id = 0,
                        StudId = inputobj.StudentId,
                        FeesAmount = inputobj.FeesAmount,
                        FeesSchedualId = inputobj.FeesSchedualId,
                        PaymentType = "Net Banking" ,
                        PayMentId = inputobj.PaymentId,
                        CreatedBy = null,
                        CreatedDate = DateTime.Now
                    };
                    await _context.FeesPayments.AddAsync(obj);
                    await _context.SaveChangesAsync();
                    return true;
                }
                else
                {
                    return false;
                }
            }
            catch (Exception)
            {
                throw;
            }
        }

        public async Task<string> InsertUpdateFeesAmount(ManageBackend.Models.FessAmount inputData)
        {
            if (inputData.Id == 0)
            {
                inputData.CreatedDate = DateTime.Now;
                await _context.FessAmounts.AddAsync(inputData);
                await _context.SaveChangesAsync();
                return "Fees Amount Created SuccessFully";
            }
            else
            {
                var feesAMount = await _context.FessAmounts.Where(f => f.StandId == inputData.StandId && f.Month == inputData.Month).AsNoTracking().FirstOrDefaultAsync();
                if (feesAMount != null)
                {
                    inputData.CreatedDate = feesAMount.CreatedDate;
                    _context.FessAmounts.Update(inputData);
                    _context.SaveChangesAsync();
                    return "Fees Amount Updated SuccessFully";
                }
                else
                {
                    return null;
                }
            }

        }

        public async Task<dynamic> FeesPaymentByStudentId(int studentId)
        {
             List<dynamic> res = new List<dynamic>();
            var List = await (from stu in _context.Students.Where(s => s.Id == studentId)
                              join feesam in _context.FessAmounts on stu.StandardId equals feesam.StandId into feesamt
                              
                              from feeamount in feesamt.DefaultIfEmpty()
                              select new
                              {
                                 
                                  RollNumber = stu.RollNo,
                                  StudentName = stu.FirstName + " " + stu.MiddleName + " " + stu.LastName,
                                  Amount = feeamount.Amount,
                                  Instalments = feeamount.Month == 1 ? "First 6 Month" : "Last 6 month",
                                  Duration = feeamount.Month

                                  
                              }).ToListAsync();
            var paymentList = await _context.FeesPayments.Where(a => a.StudId == studentId).ToListAsync();

            foreach (var item in List)
            {
                var objpay = paymentList.Where(p => p.FeesSchedualId == item.Duration.ToString()).FirstOrDefault();
                var obj = new
                {
                    RollNumber = item.RollNumber,
                    StudentName = item.StudentName,
                    Amount = item.Amount,
                    status = objpay == null ?  "Unpaid" : "Paid" ,
                    Duration = item.Instalments,
                    Id = objpay == null ? 0 : objpay.Id,
                };
                res.Add(obj);
            }

            return res;
        }

        public async Task<dynamic> AllFeesPaymentList()
        {
            List<dynamic> res = new List<dynamic>();
            var List = await (from stu in _context.Students
                              join feesam in _context.FessAmounts on stu.StandardId equals feesam.StandId into feesamt

                              from feeamount in feesamt.DefaultIfEmpty()
                              join std in _context.Standards on stu.StandardId equals std.Id into stand
                              from standard in stand.DefaultIfEmpty()
                              select new
                              {
                                  StudId = stu.Id,
                                  Standard = standard.Name ,
                                  RollNumber = stu.RollNo,
                                  StudentName = stu.FirstName + " " + stu.MiddleName + " " + stu.LastName,
                                  Amount = feeamount.Amount,
                                  Instalments = feeamount.Month == 1 ? "First 6 Month" : "Last 6 month",
                                  Duration = feeamount.Month
                              }).ToListAsync();

            foreach (var item in List)
            {
                var objpay = await _context.FeesPayments.Where(p => p.StudId == item.StudId && p.FeesSchedualId == item.Duration.ToString()).FirstOrDefaultAsync();
                var obj = new
                {
                    StudId = item.StudId ,
                    Standard = item.Standard , 
                    RollNumber = item.RollNumber,
                    StudentName = item.StudentName,
                    Amount = item.Amount,
                    status = objpay == null ? "Unpaid" : "Paid",
                    Duration = item.Instalments,
                    Month = item.Duration ,
                    Id = objpay == null ? 0 : objpay.Id,
                };
                res.Add(obj);
            }
            return res;
        }

        public async Task<dynamic> getAllFeesAmount()
        {
            var list = await (from amt in _context.FessAmounts
                              join std in _context.Standards on amt.StandId equals std.Id into stand
                              from standard in stand.DefaultIfEmpty()
                              select new
                              {
                                  Id = amt.Id,
                                  Standard = standard.Name,
                                  Month = amt.Month == 1 ? "First 6 Month" : "Last 6 month",
                                  MonthId = amt.Month,
                                  StandardId = standard.Id ,
                                  Amount = amt.Amount,
                                  CreatedDate = amt.CreatedDate ,
                              }).ToListAsync();
            return list;
        }

        public async Task<ManageBackend.Models.FessAmount> getFeesAmountById(int Id)
        {
            var amountobj = await _context.FessAmounts.Where(f => f.Id == Id).FirstOrDefaultAsync();
            return amountobj;
        }

        public async Task<string> getReciptByPaymentId(int Id)
        {
            var obj = await (from feepay in _context.FeesPayments
                             where feepay.Id == Id
                             join stud in _context.Students on feepay.StudId equals stud.Id
                             join std in _context.Standards on stud.StandardId equals std.Id into stand
                             from standard in stand.DefaultIfEmpty()
                             select new
                             {
                                sname = stud.FirstName + " " + stud.MiddleName + " "+ stud.LastName,
                                standard = standard.Name ,
                                roll = stud.RollNo ,
                                date = feepay.CreatedDate ,
                                paymethod = feepay.PaymentType.Trim() ,
                                paymentId = feepay.PayMentId ,
                                duration = feepay.FeesSchedualId.Trim() == "1" ? "First 6 Month" : "Last 6 month" ,
                                invoiceNo = feepay.Id ,
                                amount=feepay.FeesAmount
                             }).FirstOrDefaultAsync();


            string messagestring = SystemUtility.GetTemplateMessageString("Recipt");
            messagestring = messagestring.Replace("#Name#", obj.sname)
                                   .Replace("#Standard#", obj.standard)
                                   .Replace("#RollNo#", obj.roll.ToString())
                                   .Replace("#Date#", Convert.ToDateTime(obj.date).ToString("dd MMMM yyyy"))
                                   .Replace("#PayMethod#", obj.paymethod)
                                   .Replace("#PaymentId#", obj.paymethod == "Cheque" ? "Cheque Number" : "TransactionId")
                                   .Replace("#PaymentIdValue#", obj.paymentId == null ? "-" : obj.paymentId.ToString())
                                   .Replace("#Duration#", obj.duration.ToString())
                                   .Replace("#InvoiceNo#", obj.invoiceNo.ToString())

                                   .Replace("#TotalAmount#", obj.amount.ToString());
            //var patment = await _context.feespayments.where(p => p.id == id).firstordefaultasync();
            return messagestring;
        }

        public async Task<bool> PayFeesByAdmin(ManageBackend.Models.FeesPayment inputDTO)
        {
           inputDTO.CreatedDate = DateTime.Now;
           await _context.FeesPayments.AddAsync(inputDTO);
           await _context.SaveChangesAsync();
            return true;
        }
     
    }


}
