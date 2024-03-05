import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ServiceBase } from 'src/app/global/base-class/service-base';

@Injectable({
  providedIn: 'root',
})
export class HolidayService extends ServiceBase {
  private readonly DefaultURL = this.apiUrlDomain + 'Holiday';
  private readonly InsertUpdateHolidayURL = this.DefaultURL + '/InsertUpdate';
  private readonly getSingleHolidayURL =
    this.DefaultURL + '/GetSingleHoliday?holidayId=';
  private readonly GetForDashboardURL = this.DefaultURL + '/GetForDashboard';

  constructor(private http: HttpClient) {
    super();
  }

  GetAllHoliday() {
    return this.http.get(this.DefaultURL);
  }

  InsertUpdateHoliday(payload: any) {
    return this.http.post(this.InsertUpdateHolidayURL, payload);
  }

  getSingleHoliday(holidayId: any) {
    return this.http.get(this.getSingleHolidayURL + holidayId);
  }

  deleteSingleHoliday(holidayID: any) {
    return this.http.delete(this.DefaultURL + '?holidayId=' + holidayID);
  }

  GetForDashboard() {
    return this.http.get(this.GetForDashboardURL);
  }
}
