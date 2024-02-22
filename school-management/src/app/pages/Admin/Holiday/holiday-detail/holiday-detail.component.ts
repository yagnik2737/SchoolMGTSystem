import { Component, HostListener, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { HolidayService } from '../service/holiday.service';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { GlobalClass } from 'src/app/global/helpers/globalClass';

@Component({
  selector: 'app-holiday-detail',
  templateUrl: './holiday-detail.component.html',
  styleUrls: ['./holiday-detail.component.scss'],
})
export class HolidayDetailComponent extends DetailBase implements OnInit {
  ngOnInit(): void {
    this.initPopupToolbarItems();
    this.onPopupInitialized();
  }

  rForm: FormGroup;
  holidayID: any;
  popupToolbarItems: Array<any> = [];

  constructor(
    public spin: NgxSpinnerService,
    private fb: FormBuilder,
    private holidayser: HolidayService,
    private global: GlobalClass
  ) {
    super(spin);
  }

  initData() {
    this.InitForm();
    if (this.holidayID != null) {
      this.holidayser.getSingleHoliday(this.holidayID).subscribe((res) => {
        this.global.set_Value_From_Object_To_rForm(res, this.rForm);
      });
    } else {
      this.popupVisible = true;
    }
    this.popupVisible = true;
  }

  InitForm() {
    this.rForm = this.fb.group({
      id: [0],
      holidayName: [null, Validators.required],
      startDate: [null, Validators.required],
      endDate: [null],
      isActive: [true],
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
        'Save',
        true,
        this.onBtnSaveClick,
        this.isDataProcessing
      ),
      new ButtonOptions('', false, null, this.isDataProcessing),
      new ButtonOptions('', false, null, this.isDataProcessing)
    );
  }

  public minTo: Date = new Date();

  public onFromValueChanged(e) {
    if (e.value) {
      this.minTo = e.value;
    }
  }

  onBtnSaveClick = () => {
    if (super.isFormValid(this.rForm)) {
      super.ToggleLoadingPanel(true);
      this.holidayser
        .InsertUpdateHoliday(this.rForm.value)
        .subscribe((res: any) => {
          if (res.success) {
            super.ToggleLoadingPanel(false);
            this.popupVisible = false;
            this.isDataSaved = true;
            CustomDialogHelper.notifySuccessMsg(res.message);
          }
        });
    } else {
      CustomDialogHelper.notifyErrorMsg('Please Fill all required Fields !!');
    }
  };

  onBtnCancelClick = () => {
    this.popupVisible = false;
  };

  @HostListener('window:resize', ['$event'])
  onPopupInitialized() {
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
