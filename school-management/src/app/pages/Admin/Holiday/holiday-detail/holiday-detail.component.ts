import { Component, ComponentFactoryResolver, HostListener, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { GlobalClass } from 'src/app/global/helpers/globalClass';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';

@Component({
  selector: 'app-holiday-detail',
  templateUrl: './holiday-detail.component.html',
  styleUrls: ['./holiday-detail.component.scss']
})
export class HolidayDetailComponent extends DetailBase implements OnInit {
  rForm:FormGroup;
  public popupToolbarItems: any[];
  now: Date = new Date();
  min: Date = new Date(1980, 0, 1);
  constructor(private componentFactoryResolver: ComponentFactoryResolver,
    public spinnerser: NgxSpinnerService,
    public fb: FormBuilder,
    public global: GlobalClass,
    public dialoghelper: CustomDialogHelper){
    super(spinnerser)
  }
  ngOnInit(): void {
    this.rForm = this.fb.group({
      id: new FormControl(0),
      holidayName: new FormControl(null),
      startDate: new FormControl(null),
      endDate: new FormControl(null),
      isActive: new FormControl(true),
      createdDate: new FormControl(null)
    });
    this.initPopupToolbarItems();
    this.popupVisible = true;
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

  onBtnCancelClick = () => {
    this.popupVisible = false;
    this.isChangesDiscarded = true;
  };

  onBtnSaveClick = () => {
    this.onSave();
    // this.onBtnCancelClick,
    // this.onBtnCancelClick
  };

  onSave = () => {
    if (super.isFormValid(this.rForm)) {
      this.ToggleLoadingPanel(true);
      this.isDataProcessing = true;

      // let object = {
      //   studentObj: this.rForm.value,
      //   attchmentObj: this.DocForm.value,
      // };

      // this.service.InsertUpdateStudent(object).subscribe(
      //   (res: any) => {
      //     if (res.success) {
      //       this.isDataProcessing = false;
      //       super.ToggleLoadingPanel(false);
      //       this.isDataSaved = true;
      //       this.popupVisible = false;
      //       CustomDialogHelper.notifySuccessMsg(res.message);
      //     }
      //   },
      //   (error) => {
      //     this.ToggleLoadingPanel(false);
      //     CustomDialogHelper.notifyErrorMsg(error);
      //   }
      // );
    } else {
      CustomDialogHelper.notifyErrorMsg('Please Fill all Required Fields');
    }
  };

  @HostListener('window:resize', ['$event'])
  public onLookupPopupInitialized(e) {
    if (window.innerWidth > 767 && window.innerWidth < 991) {
      this.popupWidth = 300;
      this.popupHeight = 'auto';
    }
    else if (window.innerWidth > 991) {
      this.popupWidth = 600;
      this.popupHeight = 'auto';
    }
    else {
      this.popupWidth = window.innerWidth - 15;
      this.popupHeight = 'auto';
    }
  }

}
