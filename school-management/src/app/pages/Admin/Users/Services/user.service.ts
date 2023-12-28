import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class UserService extends ServiceBase {
  private readonly getAllUsersURL = this.apiUrlDomain + 'api/users';
  constructor(private http: HttpClient) {
    super();
  }

  getAllUsers() {
    return this.http.get(this.getAllUsersURL);
  }
}
