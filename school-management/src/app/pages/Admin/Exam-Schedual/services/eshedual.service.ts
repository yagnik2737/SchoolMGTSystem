import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { scheduled } from 'rxjs';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class EShedualService extends ServiceBase {
  private readonly DefaultURL = this.apiUrlDomain + 'ExamSchedual';
  private readonly InsertUpdateExamSchedualURL =
    this.DefaultURL + '/InsertUpdate';
  private readonly getStandardURL = this.apiUrlDomain + 'Standard';
  private readonly getAllAttechmentsBySchedualIdURL =
    this.DefaultURL + '/GetAllAttechmentsBySchedualID/';
  private readonly InsertUpdateExamAttechmentsURL =
    this.DefaultURL + '/InsertUpdateAttechments';
  private readonly DeleteEScedualAttechmentsURL =
    this.DefaultURL + '/Attechmets?attechId=';
  private readonly DeleteExamSchedualURL = this.DefaultURL + '?SchedualId=';
  private readonly GetSchedualsByStandardURL =
    this.DefaultURL + '/GetSchedualsByStandard?studId=';

  private readonly getSigleSchedualURL = this.DefaultURL + '/getById/';
  constructor(private http: HttpClient) {
    super();
  }

  InsertUpdateExamSchedual(payload) {
    return this.http.post(this.InsertUpdateExamSchedualURL, payload);
  }

  getAllScheduals() {
    return this.http.get(this.DefaultURL);
  }

  getSigleSchedual(schedualId: number) {
    return this.http.get(this.getSigleSchedualURL + schedualId);
  }

  getStandard() {
    return this.http.get(this.getStandardURL);
  }

  getAllAttechmentsBySchedualId(SchedualId: number) {
    return this.http.get(this.getAllAttechmentsBySchedualIdURL + SchedualId);
  }

  InsertUpdateExamAttechments(payload: any) {
    return this.http.post(this.InsertUpdateExamAttechmentsURL, payload);
  }

  DeleteEScedualAttechments(Id: any) {
    return this.http.delete(this.DeleteEScedualAttechmentsURL + Id);
  }

  DeleteExamSchedual(SchedualId: any) {
    return this.http.delete(this.DeleteExamSchedualURL + SchedualId);
  }

  GetSchedualsByStandard(stdId: any) {
    return this.http.get(this.GetSchedualsByStandardURL + stdId);
  }
}
