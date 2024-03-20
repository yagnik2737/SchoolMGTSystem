import { Component, ElementRef, ViewChild } from '@angular/core';
import { DxFormComponent } from 'devextreme-angular';

import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  @ViewChild('loginForm', { static: false }) loginForm: DxFormComponent;
  @ViewChild('forgetPasswordForm', { static: false })
  forgetPasswordForm: DxFormComponent;
  @ViewChild('audioOption') audioPlayerRef: ElementRef;
  public isDataProcessing = false;

  popupVisible = false;
  public loginInfo = {
    roleId: 1,
    username: '',
    password: '',
  };
  public showLoginForm: boolean = true;
  public btnSigninText = 'Sign in';

  public isBtnSigninDisabled = false;
  public loginFailed = false;

  public isLogin = true;
  public isSignup = false;
  public currentYear: number = new Date().getFullYear();
  public loginMsg: string;
  public email: string;
  public emailPattern: any = /^(\w-*\.*)+@(\w-?)+(\.\w{2,})+$/;
  public loginPanelWidth = 550;
  public loginFailedMsg: string;
  public emailValidateFailed: any;
  public userIdValidateFailed: boolean;
  public emailValidateMsg: string;
  public userIdValidateMsg: string;
  public resetBtnText = 'Recover Password';
  public isClient: boolean = false;
  public dtsRoles: any[] = [
    {
      lookupValue: 1,
      lookupText: 'Administrator',
    },
    {
      lookupValue: 4,
      lookupText: 'Teacher',
    },
    {
      lookupValue: 3,
      lookupText: 'Student',
    },
    // {
    //   lookupValue: 2,
    //   lookupText: 'Clerk',
    // },
  ];

  constructor(
    private authSer: AuthService,
    public router: Router,
    private spinner: NgxSpinnerService
  ) {}

  private validateFormData(): boolean {
    const result: any = this.loginForm.instance.validate();
    console.log(result);
    if (!result.isValid) {
      result.brokenRules[0].validator.focus();
      return false;
    }
    return true;
  }

  onFrmLoginEditorEnterKey(e: any) {
    this.onSignInBtnClick();
  }

  onSignInBtnClick() {
    if (this.validateFormData()) {
      this.loginFailed = false;
      this.btnSigninText = 'Signing In ...';
      this.isBtnSigninDisabled = true;
      this.loadsysytem();
    }
  }

  public playsound() {
    let audio = new Audio();
    audio.src = '../../../assets/welcome.mp3';
    audio.load();
    audio.play();
  }

  loadsysytem() {
    this.spinner.show();
    this.authSer.loginuser(this.loginInfo).subscribe(
      (res: any) => {
        this.spinner.hide();
        if (res.success) {
          this.isDataProcessing = false;
          this.playsound();
          this.authSer.storeuserprofile(res);
          this.router.navigate(['/home']);
        }
      },
      (err) => {
        this.spinner.hide();
        this.loginFailed = true;
        this.loginFailedMsg =
          "<i class='bx bx-info-circle me-2'></i>" + err.error;
        this.btnSigninText = 'Sign in';
        this.isBtnSigninDisabled = false;
      }
    );
  }

  onChangeScreenClick(name: any) {}
}
