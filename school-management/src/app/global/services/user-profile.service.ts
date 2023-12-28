import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserProfileService {
  constructor() {}

  private _Role: string;
  set Role(Role: string) {
    this._Role = Role;
    sessionStorage.setItem('userRole', String(Role));
  }

  get Role() {
    var role = sessionStorage.getItem('userRole');
    if (role) {
      return role;
    }
    return this._Role;
  }

  private _RoleId: string;
  set RoleId(RoleId: string) {
    this._RoleId = RoleId;
    sessionStorage.setItem('userRoleId', String(RoleId));
  }

  get RoleId() {
    var role = sessionStorage.getItem('userRoleId');
    if (role) {
      return role;
    }
    return this._RoleId;
  }

  private _UserName: string;
  set UserName(UserName: string) {
    this._UserName = UserName;
    sessionStorage.setItem('UserName', String(UserName));
  }

  get UserName() {
    var Username = sessionStorage.getItem('UserName');
    if (Username) {
      return Username;
    }
    return this._UserName;
  }

  private _Image: string;
  set Image(image: string) {
    this._Image = image;
    sessionStorage.setItem('UserImage', String(image));
  }

  get Image() {
    var image = sessionStorage.getItem('UserImage');
    if (image) {
      return image;
    }
    return this._Image;
  }
}
