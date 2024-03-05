import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class HolidayService extends ServiceBase {
  private readonly defaultURL = this.apiUrlDomain;
  private readonly getAllStudentURL = this.defaultURL + 'Holiday/';
  private readonly getByIdURL = this.defaultURL + 'Holiday/getById/';
  private readonly InsertUpdateStudentURL = this.defaultURL + 'Holiday/InsertUpdate/';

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
    // return this.http.delete(this.DeleteStudentURL + id);
  }

}
