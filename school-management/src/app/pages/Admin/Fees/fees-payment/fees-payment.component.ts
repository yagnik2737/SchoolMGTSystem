import { Component } from '@angular/core';
import { FeesService } from '../Service/fees.service';

@Component({
  selector: 'app-fees-payment',
  templateUrl: './fees-payment.component.html',
  styleUrls: ['./fees-payment.component.scss'],
})
export class FeesPaymentComponent {
  constructor(private feesPayser: FeesService) {}

  onBtnPayFeesClicked(Amount: any) {
    const options: any = {
      key: 'rzp_test_Mo1tBxTl93wZQ9',
      amount: Amount * 100, // amount should be in paise format to display Rs 1255 without decimal point
      currency: 'INR',
      name: 'Vision International school', // company name or product name
      description: 'vesu , surat', // product description
      image: '../../../../../assets/images/logo.png', // company logo or product image
      order_id: 1, // order_id created by you in backend
      modal: {
        // We should prevent closing of the form when esc key is pressed.
        escape: false,
      },

      notes: {
        // include notes if any
      },

      theme: {
        color: '#c4996c',
      },
    };
    options.handler = (response, error) => {
      options.response = response;
      console.log(response);
      console.log(options);
      // call your backend api to verify payment signature & capture transaction
    };
    options.modal.ondismiss = () => {
      // handle the case when user closes the form while transaction is in progress
      console.log('Transaction cancelled.');
    };
    const rzp = new this.feesPayser.nativeWindow.Razorpay(options);
    rzp.open();
  }
}
