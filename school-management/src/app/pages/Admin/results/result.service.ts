import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class ResultService extends ServiceBase {
  private readonly defaultURL = this.apiUrlDomain + 'Result';
  private readonly getResultMarksURL = this.defaultURL + '/GetResultMarks';
  private readonly InsertUpdateMarksURL =
    this.defaultURL + '/InsertUpdateResultMarks';

  constructor(private http: HttpClient) {
    super();
  }

  getResultMarks(stdId: any, schedId: any) {
    return this.http.get(
      this.getResultMarksURL + '?StdId=' + stdId + '&SchedualId=' + schedId
    );
  }

  InsertUpdateMarks(payload: any) {
    return this.http.post(this.InsertUpdateMarksURL, payload);
  }
}
