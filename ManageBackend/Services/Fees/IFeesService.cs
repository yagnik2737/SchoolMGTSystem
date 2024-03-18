using ManageBackend.Services.Fees.DTO;
using Microsoft.AspNetCore.Components.Forms;

namespace ManageBackend.Services.Fees
{
    public interface IFeesService
    {
        Task<dynamic> ProcessMerchantOrder(int Amount);
        Task<bool> CompleteOrderProcess(paymentCompleteDTO inputobj);
        public Task<string> InsertUpdateFeesAmount(ManageBackend.Models.FessAmount inputData);
        public  Task<dynamic> FeesPaymentByStudentId(int studentId);
        public Task<dynamic> AllFeesPaymentList();
        public  Task<dynamic> getAllFeesAmount();
        public  Task<ManageBackend.Models.FessAmount> getFeesAmountById(int Id);
        public  Task<string> getReciptByPaymentId(int Id);
        public Task<bool> PayFeesByAdmin(ManageBackend.Models.FeesPayment inputDTO);
    }
}
