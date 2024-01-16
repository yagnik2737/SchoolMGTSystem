import { Component, ComponentFactoryResolver, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { GlobalClass } from 'src/app/global/helpers/globalClass';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { AdreessService } from 'src/app/global/services/adreess.service';
import { UserProfileService } from 'src/app/global/services/user-profile.service';


@Component({
  selector: 'app-student-detail',
  templateUrl: './student-detail.component.html',
  styleUrls: ['./student-detail.component.scss']
})
export class StudentDetailComponent extends DetailBase implements OnInit {
  public popupToolbarItems: any[];

  constructor(
    private componentFactoryResolver: ComponentFactoryResolver,
    public spinnerser: NgxSpinnerService,
    public fb: FormBuilder,
    public AddressSer: AdreessService,
    public globalclass: GlobalClass,
    public dialoghelper: CustomDialogHelper,
    public userprofileser: UserProfileService
  ) {
    super(spinnerser);
  }
  ngOnInit(): void {
    this.initPopupToolbarItems();
    this.popupVisible =true;
    this.ToggleLoadingPanel(false);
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
      // this.onSave,
      // this.onBtnCancelClick,
      // this.onBtnCancelClick
  };

  onSave = () => {}
}
