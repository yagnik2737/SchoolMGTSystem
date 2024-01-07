import { Injectable } from '@angular/core';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class SubjectService extends ServiceBase {
  private readonly defaultURL = this.apiUrlDomain + 'users';

  constructor() {
    super();
  }
}
