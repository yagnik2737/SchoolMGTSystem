import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgxSpinner, NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { EShedualService } from '../services/eshedual.service';
import { GlobalClass } from 'src/app/global/helpers/globalClass';

@Component({
  selector: 'app-eschedual-detail',
  templateUrl: './eschedual-detail.component.html',
  styleUrls: ['./eschedual-detail.component.scss'],
})
export class ESchedualDetailComponent extends DetailBase implements OnInit {
  popupToolbarItems: Array<any> = [];
  rForm: FormGroup;
  todayDate = new Date();
  schedualID: number;

  ngOnInit(): void {
    this.initPopupToolbarItems();
    this.InitForm();
    this.popupVisible = true;
  }

  constructor(
    public spin: NgxSpinnerService,
    private fb: FormBuilder,
    private ser: EShedualService,
    private global: GlobalClass
  ) {
    super(spin);
  }

  private InitForm() {
    this.rForm = this.fb.group({
      id: [0],
      name: [null, Validators.required],
      startDate: [null, Validators.required],
      endDate: [null, Validators.required],
    });
  }

  public initData() {
    console.log(this.schedualID);
    if (this.schedualID > 0) {
      super.ToggleLoadingPanel(true);
      this.ser.getSigleSchedual(this.schedualID).subscribe((res) => {
        console.log(res);
        super.ToggleLoadingPanel(false);
        this.global.set_Value_From_Object_To_rForm(res, this.rForm);
      });
    }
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
    if (this.rForm.valid) {
      this.ser
        .InsertUpdateExamSchedual(this.rForm.value)
        .subscribe((res: any) => {
          if (res.success) {
            this.isDataSaved = true;
            this.popupVisible = false;
            CustomDialogHelper.notifySuccessMsg(res.message);
          }
        });
    } else {
      CustomDialogHelper.notifyErrorMsg('Please Fill all Required Fields');
    }
  };

  onBtnCancelClick = () => {
    this.popupVisible = false;
  };

  onPopupHiding(e: any) {}
  public onLookupPopupInitialized(e) {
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
