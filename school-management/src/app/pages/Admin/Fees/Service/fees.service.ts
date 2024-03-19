import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { id } from '@swimlane/ngx-charts';
import { ServiceBase } from 'src/app/global/base-class/service-base';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
function _window(): any {
  return window;
}
@Injectable({
  providedIn: 'root',
})
export class FeesService extends ServiceBase {
  private readonly defaultURL = this.apiUrlDomain + 'Fees';
  private readonly ProcessPaymentRequestURL =
    this.defaultURL + '/ProcessPaymentRequest?amount=';
  private readonly varifyPaymentURL = this.defaultURL + '/VerifyPayment';
  private readonly FeesPaymentListByStudentURL =
    this.defaultURL + '/GetPaymentListByStudentId?StudentId=';
  private readonly GetReciptByPaymentIdURL =
    this.defaultURL + '/GetReciptByPaymentId?PaymentId=';
  private readonly GetAllFeesAmountURL = this.defaultURL + '/AllFeesAmounts';
  private readonly GetSingleAmountURL =
    this.defaultURL + '/GetSingleAmount?AmountId=';
  private readonly InsertUpadteAmountURL =
    this.defaultURL + '/InsertUpdateFeesAmount';
  private readonly GetAllFeesPaymentURL =
    this.defaultURL + '/GetAllFeesPayment';
  private readonly PayFeesByAdminURL = this.defaultURL + '/PayFeesByAdmin';
  constructor(
    private http: HttpClient,
    private userProfileser: UserProfileService
  ) {
    super();
  }

  get nativeWindow(): any {
    return _window();
  }

  public ProcessPaymentRequest(amount: any) {
    return this.http.get(this.ProcessPaymentRequestURL + amount);
  }

  public varifyPayment(obj: any) {
    return this.http.post(this.varifyPaymentURL, obj);
  }

  public FeesPaymentListByStudent() {
    return this.http.get(
      this.FeesPaymentListByStudentURL + this.userProfileser.UserId
    );
  }

  public GetAllFeesAmount() {
    return this.http.get(this.GetAllFeesAmountURL);
  }

  public GetReciptById(paymentId: any) {
    return this.http.get(this.GetReciptByPaymentIdURL + paymentId);
  }

  public GetSingleAmount(Id: any) {
    return this.http.get(this.GetSingleAmountURL + Id);
  }

  public InsertUpadteAmount(payload: any) {
    return this.http.post(this.InsertUpadteAmountURL, payload);
  }

  public GetAllFeesPayment() {
    return this.http.get(this.GetAllFeesPaymentURL);
  }

  public PayFeesByAdmin(payload: any) {
    return this.http.post(this.PayFeesByAdminURL, payload);
  }
}
