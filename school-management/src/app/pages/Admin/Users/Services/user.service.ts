import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class UserService extends ServiceBase {
  private readonly defaultURL = this.apiUrlDomain + 'users';
  private readonly getUserByIdURL = this.defaultURL + '/getById/';
  private readonly InsertUpdateUserURL = this.defaultURL + '/InsertUpdate';
  private readonly getAllUserSummaryURL = this.defaultURL + '/userSummary';
  private readonly DeleteUserURL = this.defaultURL + "?userId="
  constructor(private http: HttpClient) {
    super();
  }

  getAllUsers(RoleId: any) {
    return this.http.get(this.defaultURL + '?RoleId=' + RoleId);
  }

  getUserById(UID: any) {
    return this.http.get(this.getUserByIdURL + UID);
  }

  InsertUpdateUser(user: any) {
    return this.http.post(this.InsertUpdateUserURL, user);
  }

  getAllUserSummary() {
    return this.http.get(this.getAllUserSummaryURL);
  }

  deleteUser(id : any){
    return this.http.delete(this.DeleteUserURL + id);
  }
}
