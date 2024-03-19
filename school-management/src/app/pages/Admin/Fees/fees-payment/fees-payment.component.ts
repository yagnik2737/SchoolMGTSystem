import { Component, OnInit } from '@angular/core';
import { FeesService } from '../Service/fees.service';
import { GlobalClass } from 'src/app/global/helpers/globalClass';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { ListBase } from 'src/app/global/base-class/List-base';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-fees-payment',
  templateUrl: './fees-payment.component.html',
  styleUrls: ['./fees-payment.component.scss'],
})
export class FeesPaymentComponent extends ListBase implements OnInit {
  dtsFees: Array<any> = [];
  constructor(
    private feesPayser: FeesService,
    private userprofileser: UserProfileService,
    private ngxspinner: NgxSpinnerService
  ) {
    super(ngxspinner);
  }
  ngOnInit(): void {
    this.Initdata();
  }

  Initdata() {
    super.TogglegridLoadingPanel(true);
    this.feesPayser.FeesPaymentListByStudent().subscribe((res: any) => {
      this.dtsFees = res;

      super.TogglegridLoadingPanel(false);
    });
  }

  onBtnPayFeesClicked(Amount: any, fessschedual: string) {
    var feesSchedualId =
      fessschedual.trim().toLocaleLowerCase() == 'first 6 month' ? 1 : 2;
    console.log(feesSchedualId);
    this.feesPayser.ProcessPaymentRequest(Amount).subscribe((res: any) => {
      console.log(res);
      const options: any = {
        key: 'rzp_test_Mo1tBxTl93wZQ9',
        amount: res.amount * 100, // amount should be in paise format to display Rs 1255 without decimal point
        currency: 'INR',
        name: 'Vision International school', // company name or product name
        description: 'vesu , surat', // product description
        image: '../../../../../assets/images/logo.png', // company logo or product image
        order_id: res.id, // order_id created by you in backend
        modal: {
          // We should prevent closing of the form when esc key is pressed.
          escape: false,
        },

        notes: {
          // include notes if any
        },

        theme: {
          color: '#00354d',
        },
      };
      options.handler = (response, error) => {
        options.response = response;

        var obj = {
          studentId: Number(this.userprofileser.UserId),
          orderId: response.razorpay_order_id,
          paymentId: response.razorpay_payment_id,
          feesAmount: Number(Amount),
          feesSchedualId: feesSchedualId.toString(),
        };
        this.feesPayser.varifyPayment(obj).subscribe((res: any) => {
          if (res.success) {
            CustomDialogHelper.notifySuccessMsg(res.message);
            this.Initdata();
          } else {
            CustomDialogHelper.notifyErrorMsg(res.message);
          }
        });
        // call your backend api to verify payment signature & capture transaction
      };
      options.modal.ondismiss = () => {
        // handle the case when user closes the form while transaction is in progress
        console.log('Transaction cancelled.');
        CustomDialogHelper.notifyErrorMsg('oops,Transection Canceled!');
      };
      const rzp = new this.feesPayser.nativeWindow.Razorpay(options);
      rzp.open();
    });
  }

  onFeesReciptbtnClick(id: any) {
    super.ToggleLoadingPanel(true);
    this.feesPayser.GetReciptById(id).subscribe((res: any) => {
      super.ToggleLoadingPanel(false);
      console.log(res);
      var tab = window.open('') as Window;
      tab.document.open();
      tab.document.write(res.html);
      tab.document.close();
    });
  }
}
