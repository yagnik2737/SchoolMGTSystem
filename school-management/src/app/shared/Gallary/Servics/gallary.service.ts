import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class GallaryService extends ServiceBase {
  private readonly defaultURL = this.apiUrlDomain + 'Gallary';
  private readonly InsertUpdateGallaryURL = this.defaultURL + '/InsertUpdate';
  constructor(private http: HttpClient) {
    super();
  }

  InsertUpdateGallary(payload: any) {
    return this.http.post(this.InsertUpdateGallaryURL, payload);
  }

  GetAllGallary() {
    return this.http.get(this.defaultURL);
  }
}
