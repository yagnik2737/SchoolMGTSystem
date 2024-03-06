import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class StandardService extends ServiceBase {
  private readonly defaultURL = this.apiUrlDomain + 'Standard';
  private readonly StandardsforChartsURL =
    this.defaultURL + '/GetStandardForCharts';
  constructor(private http: HttpClient) {
    super();
  }

  GetAllStandardForCharts() {
    return this.http.get(this.StandardsforChartsURL);
  }

  getAllStandards(){
    return this.http.get(this.defaultURL);
  }
}
