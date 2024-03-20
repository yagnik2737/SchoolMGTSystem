import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class SubjectService extends ServiceBase {
  private readonly defaultURL = this.apiUrlDomain;
  private readonly getAllSubjectURL = this.defaultURL + 'Subject/getAllSubject';
  private readonly getStandardURL = this.defaultURL + 'Standard';
  private readonly getByIdURL = this.defaultURL + 'Subject/getById/';
  private readonly getSubjectNameByIdsURL = this.defaultURL + 'Subject/getSubjectNameByCsv';
  private readonly InsertUpdateSubjectURL =
    this.defaultURL + 'Subject/InsertUpdate';
  constructor(private http: HttpClient) {
    super();
  }

  getAllSubject() {
    return this.http.get(this.getAllSubjectURL);
  }

  getStandard() {
    return this.http.get(this.getStandardURL);
  }

  getSubjectById(id: any) {
    return this.http.get(this.getByIdURL + `${id}`);
  }

  getSubjectNameByIds(id: string) {
    return this.http.get(this.getSubjectNameByIdsURL + `?ids=${id}`);
  }

  InsertUpdateSubject(object) {
    return this.http.post(this.InsertUpdateSubjectURL, object);
  }
}
