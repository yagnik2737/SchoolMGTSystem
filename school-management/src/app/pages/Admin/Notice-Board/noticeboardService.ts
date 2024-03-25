import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class NoticeBoardService extends ServiceBase {
  private readonly defaultURL = this.apiUrlDomain;
  private readonly getAllStudentURL = this.defaultURL + 'NoticeBoard';
  private readonly getByIdURL =
    this.defaultURL + 'NoticeBoard/GetSingleNotice/';
  private readonly InsertUpdateNoticeURL =
    this.defaultURL + 'NoticeBoard/InsertUpdateNotice/';

  constructor(private http: HttpClient) {
    super();
  }

  getSingleNotice(id: any) {
    return this.http.get(this.getByIdURL + `?id=${id}`);
  }

  getAllNotice() {
    return this.http.get(this.getAllStudentURL);
  }

  InsertUpdateNotice(object: any) {
    return this.http.post(this.InsertUpdateNoticeURL, object);
  }

  deletestudent(id: any) {
    // return this.http.delete(this.DeleteStudentURL + id);
  }
}
