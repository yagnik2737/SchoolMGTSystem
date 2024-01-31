import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceBase } from 'src/app/global/base-class/service-base';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { SystemStateService } from 'src/app/global/helpers/system-state.service';
const defaultPath = '/';
@Injectable({
  providedIn: 'root',
})
export class AuthService extends ServiceBase {
  isLogin: any;
  get loggedIn() {
    this.isLogin = this.systemStateService.loggedIn;
    if (this.isLogin === true) return true;
    return false;
  }

  private _lastAuthenticatedPath: string = defaultPath;
  set lastAuthenticatedPath(value: string) {
    this._lastAuthenticatedPath = value;
  }

  private readonly LoginURL = this.apiUrlDomain + 'auth/login';
  private readonly changePasswordURL =
    this.apiUrlDomain + 'auth/changePassword';
  constructor(
    private http: HttpClient,
    private systemStateService: SystemStateService,
    private userprofileService: UserProfileService
  ) {
    super();
  }

  loginuser(payload: any) {
    return this.http.post(this.LoginURL, payload);
  }

  ChangePassword(payload: any) {
    return this.http.post(this.changePasswordURL, payload);
  }

  storeuserprofile(user) {
    this.systemStateService.loggedIn = true;
    this.systemStateService.Token = user.token;
    this.userprofileService.UserName = user.userName;
    this.userprofileService.Role = user.role;
    this.userprofileService.Image = user.imageurl;
    this.userprofileService.RoleId = user.roleid;
    this.userprofileService.UserId = user.userId;
  }
}
