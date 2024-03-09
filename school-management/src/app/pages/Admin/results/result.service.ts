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
  private readonly getResultsForGridURL = this.defaultURL + '/GetResultForGrid';
  private readonly getResultPdfURL =
    this.defaultURL + '/getResultPdf?SchedualId=';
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

  getResultsForGrid() {
    return this.http.get(this.getResultsForGridURL);
  }

  getResultPdf(schId: any, studId: any, stdId: any) {
    return this.http.get(
      this.getResultPdfURL + schId + '&StudenId=' + studId + '&StdID=' + stdId
    );
  }
}
