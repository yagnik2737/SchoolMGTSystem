import { Component, HostListener, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { FeesService } from '../Service/fees.service';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';

@Component({
  selector: 'app-fee-pay-admin-detail',
  templateUrl: './fee-pay-admin-detail.component.html',
  styleUrls: ['./fee-pay-admin-detail.component.scss'],
})
export class FeePayAdminDetailComponent extends DetailBase implements OnInit {
  popupToolbarItems: Array<any>;
  rForm: FormGroup;
  dtsPaymentType: Array<any> = [{ name: 'Cheque' }, { name: 'Cash' }];
  DtsInstallments: Array<any> = [
    { id: '1', name: 'First 6 Month' },
    { id: '2', name: 'Last 6 Month' },
  ];
  studentId: any = 0;
  feesamount: any = 0;
  feeschedualId: any = 0;
  Duration: any;

  ngOnInit(): void {
    this.initPopupToolbarItems();
    this.onLookupPopupInitialized();
    this.InitForm();

    this.rForm.controls['paymentType'].valueChanges.subscribe((res) => {
      if (res == 'Cheque') {
        this.rForm.get('payMentId').addValidators(Validators.required);
        this.rForm.get('payMentId').updateValueAndValidity();
      } else {
        this.rForm.get('payMentId').clearValidators();
        this.rForm.get('payMentId').updateValueAndValidity();
      }
    });
  }

  constructor(
    public spin: NgxSpinnerService,
    public fb: FormBuilder,
    public profileser: UserProfileService,
    public feeser: FeesService
  ) {
    super(spin);
  }

  private InitForm() {
    this.rForm = this.fb.group({
      id: [0],
      studId: [this.studentId],
      feesAmount: [this.feesamount.toString()],
      feesSchedualId: [this.feeschedualId.toString()],
      paymentType: [null, Validators.required],
      payMentId: [null, Validators.required],
      createdBy: [this.profileser.UserId],
      createdDate: [new Date()],
    });
  }

  private initPopupToolbarItems(): void {
    this.popupToolbarItems = super.getTrowserToolbarItems(
      new ButtonOptions('', false, null),
      new ButtonOptions(
        'Cancel',
        true,
        this.onBtnCancelClick,
        this.isDataProcessing
      ),
      new ButtonOptions('', false, null, this.isDataProcessing),
      new ButtonOptions(
        'Pay',
        true,
        this.onBtnSaveClick,
        this.isDataProcessing
      ),
      new ButtonOptions('', false, null, this.isDataProcessing),
      new ButtonOptions('', false, null, this.isDataProcessing)
    );
  }

  InitEditor() {
    this.popupVisible = true;
  }

  onBtnCancelClick = () => {
    this.popupVisible = false;
  };

  onBtnSaveClick = () => {
    console.log(this.rForm.value);
    if (this.rForm.valid) {
      this.feeser.PayFeesByAdmin(this.rForm.value).subscribe((res: any) => {
        if (res.success) {
          CustomDialogHelper.notifySuccessMsg(res.message);
          this.isDataSaved = true;
          this.popupVisible = false;
        }
      });
    } else {
      CustomDialogHelper.notifyErrorMsg('Please Fill All Required Fields');
    }
    this.feeser.PayFeesByAdmin(this.rForm.value);
    console.log(this.rForm);
  };

  @HostListener('window:resize', ['$event'])
  public onLookupPopupInitialized() {
    if (window.innerWidth > 767 && window.innerWidth < 991) {
      this.popupWidth = 500;
      this.popupHeight = 'auto';
    } else if (window.innerWidth > 991) {
      this.popupWidth = 800;
      this.popupHeight = 'auto';
    } else {
      this.popupWidth = window.innerWidth - 15;
      this.popupHeight = 'auto';
    }
  }
}
