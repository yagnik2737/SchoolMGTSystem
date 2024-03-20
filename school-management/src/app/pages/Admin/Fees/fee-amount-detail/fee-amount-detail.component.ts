import { Component, HostListener, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { FeesService } from '../Service/fees.service';
import { GlobalClass } from 'src/app/global/helpers/globalClass';
import { StandardService } from '../../standard/service/standard.service';
import { forkJoin } from 'rxjs';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';

@Component({
  selector: 'app-fee-amount-detail',
  templateUrl: './fee-amount-detail.component.html',
  styleUrls: ['./fee-amount-detail.component.scss'],
})
export class FeeAmountDetailComponent extends DetailBase implements OnInit {
  popupToolbarItems: Array<any> = [];
  AmountId: any = 0;
  dtsStandard: Array<any> = [];
  dtsAMountList: Array<any> = [];
  DtsInstallments: Array<any> = [
    { id: 1, name: 'First 6 Month' },
    { id: 2, name: 'Last 6 Month' },
  ];

  rForm: FormGroup;
  ngOnInit(): void {
    this.initPopupToolbarItems();
    this.onLookupPopupInitialized();
  }

  constructor(
    public ngxspinner: NgxSpinnerService,
    private fb: FormBuilder,
    private feeser: FeesService,
    private global: GlobalClass,
    private stdser: StandardService
  ) {
    super(ngxspinner);
  }

  InitEditors() {
    this.InitForm();
    var datasource = [this.stdser.getAllStandards()];
    if (this.AmountId > 0) {
      datasource.push(this.feeser.GetSingleAmount(this.AmountId));
    }

    forkJoin(datasource).subscribe((res: any) => {
      this.popupVisible = true;

      if (this.AmountId > 0)
        this.global.set_Value_From_Object_To_rForm(res[1], this.rForm);
      this.dtsStandard = res[0];
    });
  }

  InitForm() {
    this.rForm = this.fb.group({
      id: [0],
      standId: [null, Validators.required],
      month: [null, Validators.required],
      amount: [null, [Validators.required, Validators.min(0)]],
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
      new ButtonOptions('', true, this.onBtnSaveClick, this.isDataProcessing),
      new ButtonOptions('', false, null, this.isDataProcessing),
      new ButtonOptions('', false, null, this.isDataProcessing)
    );
  }

  onBtnSaveClick = () => {
    console.log(this.rForm);
    if (this.rForm.valid) {
      if (this.isEditMode) {
        this.feeser
          .InsertUpadteAmount(this.rForm.getRawValue())
          .subscribe((res: any) => {
            CustomDialogHelper.notifySuccessMsg(res.message);
            this.popupVisible = false;
          });
      } else {
        console.log(
          this.rForm.controls['standId'].value,
          this.rForm.controls['month'].value,
          this.dtsAMountList
        );
        var obj = this.dtsAMountList.find(
          (ele) =>
            ele.standardId == this.rForm.controls['standId'].value &&
            ele.monthId == this.rForm.controls['month'].value
        );
        console.log(obj);
        if (obj == null) {
          this.feeser
            .InsertUpadteAmount(this.rForm.getRawValue())
            .subscribe((res: any) => {
              CustomDialogHelper.notifySuccessMsg(res.message);
              this.popupVisible = false;
            });
        } else {
          CustomDialogHelper.notifyErrorMsg(
            'Instalments Already added of this standard'
          );
        }
      }
      this.isDataSaved = true;
    } else {
      CustomDialogHelper.notifyErrorMsg('Please Fil all required Fields');
    }
  };

  onBtnCancelClick = () => {
    this.popupVisible = false;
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
