import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class StudentService extends ServiceBase {
  private readonly defaultURL = this.apiUrlDomain;
  private readonly getAllStudentURL = this.defaultURL + 'Student/';
  private readonly getByIdURL = this.defaultURL + 'Student/getById/';
  private readonly InsertUpdateStudentURL = this.defaultURL + 'Student/InsertUpdate/';
  private readonly DeleteStudentURL = this.defaultURL + "Student?studentId="

  constructor(private http: HttpClient) {
    super();
  }

  getStudentById(id: any) {
    return this.http.get(this.getByIdURL + `${id}`);
  }

  getAllStudent(id: any) {
    if (id == null)
      return this.http.get(this.getAllStudentURL);
    else
      return this.http.get(this.getAllStudentURL + `?StandId=${id}`);
  }

  InsertUpdateStudent(object: any) {
    return this.http.post(this.InsertUpdateStudentURL, object);
  }

  deletestudent(id : any){
    return this.http.delete(this.DeleteStudentURL + id);
  }

}
