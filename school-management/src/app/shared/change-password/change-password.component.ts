import { Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { DxFormComponent } from 'devextreme-angular';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { AuthService } from '../login/services/auth.service';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent extends DetailBase implements OnInit {
  @ViewChild('frmChangePassword', { static: false })
  frmChangePassword: DxFormComponent;
  public dtsChangePassword: any = {};
  public popupToolbarItems: any[] = [];

  ngOnInit(): void {
    this.popupVisible = true;
    this.initPopupToolbarItems();
    this.onPasswordPopupInitialized();
  }

  constructor(
    public spin: NgxSpinnerService,
    public Authform: AuthService,
    public userSer: UserProfileService
  ) {
    super(spin);
  }

  private initPopupToolbarItems(): void {
    this.popupToolbarItems = super.getTrowserToolbarItems(
      new ButtonOptions('Cancel', false, null),
      new ButtonOptions('', true, this.onBtnCancelClick, this.isDataProcessing),
      new ButtonOptions('Next', false, null, this.isDataProcessing),
      new ButtonOptions('Save', true, this.saveData, this.isDataProcessing),
      new ButtonOptions('Next', false, null, this.isDataProcessing),
      new ButtonOptions('Next', false, null, this.isDataProcessing)
    );
  }

  onBtnCancelClick = () => {
    this.popupVisible = false;
  };

  saveData = () => {
    if (this.validatePasswordForm()) {
      var params = {
        roleId: this.userSer.RoleId,
        userId: this.userSer.UserId,
        oldPassword: this.dtsChangePassword.oldPassword,
        newPassword: this.dtsChangePassword.newPassword,
      };
    }
    this.Authform.ChangePassword(params).subscribe((res: any) => {
      if (res.success) {
        this.popupVisible = false;
        CustomDialogHelper.notifySuccessMsg(res.massage);
      } else {
        CustomDialogHelper.notifyErrorMsg(res.massage);
      }
    });
  };

  public comparePassword = () => {
    return this.frmChangePassword.instance.option('formData').newPassword;
  };

  @HostListener('window:resize', ['$event'])
  onPasswordPopupInitialized() {
    if (window.innerWidth > 767) {
      this.popupWidth = 500;
      this.popupHeight = 'auto';
    } else {
      this.popupWidth = window.innerWidth - 15;
      this.popupHeight = 'auto';
    }
  }

  private validatePasswordForm() {
    const result: any = this.frmChangePassword.instance.validate();
    if (result.isValid) {
      return true;
    } else {
      result.brokenRules[0].validator.focus();
      return false;
    }
  }
}
