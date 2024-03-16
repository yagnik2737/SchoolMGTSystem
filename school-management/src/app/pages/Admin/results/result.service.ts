import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class ResultService extends ServiceBase {
  private readonly defaultURL = this.apiUrlDomain + 'Result';
  private readonly getResultMarksURL = this.defaultURL + '/GetResultMarks/';
  private readonly getGetAllResultsURL = this.defaultURL + '/GetAllResults/';
  private readonly InsertUpdateMarksURL = this.defaultURL + '/InsertUpdateResultMarks';
  private readonly getResultsForGridURL = this.defaultURL + '/GetResultForGrid';
  private readonly getResultPdfURL = this.defaultURL + '/getResultPdf?SchedualId=';
  private readonly InsertUpdateResult = this.defaultURL + '/InsertUpdateResult';
  constructor(private http: HttpClient) {
    super();
  }

  getResultMarks(stdId: any, schedId: any) {
    return this.http.get(
      this.getResultMarksURL + '?StdId=' + stdId + '&SchedualId=' + schedId
    );
  }

  GetAllResults(stdId: any, schedId: any,totalMark) {
    return this.http.get(
      this.getGetAllResultsURL + '?stdId='+stdId+'&SchedualID='+schedId+'&TotalMarks='+totalMark
    );
  }

  InsertUpdateMarks(payload: any) {
    return this.http.post(this.InsertUpdateMarksURL, payload);
  }

  InsertUpdateRuselt(payload: any) {
    return this.http.post(this.InsertUpdateResult, payload);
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
