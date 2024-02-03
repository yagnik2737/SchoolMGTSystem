import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class TeacherService extends ServiceBase {
  private readonly defaultURL = this.apiUrlDomain;
  private readonly getAllTeacherURL = this.defaultURL + 'Teacher/';
  private readonly getByIdURL = this.defaultURL + 'Teacher/getById/';
  private readonly InsertUpdateTeacherURL = this.defaultURL + 'Teacher/InsertUpdate/';
  private readonly DeleteTeacherURL = this.defaultURL + "Teacher?teacherId="


  constructor(private http: HttpClient) {
    super();
  }

  getTeacherById(id: any) {
    return this.http.get(this.getByIdURL + `${id}`);
  }

  getAllTeacher(id: any) {
    if (id == null)
      return this.http.get(this.getAllTeacherURL);
    else
      return this.http.get(this.getAllTeacherURL + `?StandId=${id}`);
  }

  InsertUpdateTracher(object: any) {
    return this.http.post(this.InsertUpdateTeacherURL, object);
  }

  DeleteTeacher(id : any){
    return this.http.delete(this.DeleteTeacherURL + id);
  }
}
