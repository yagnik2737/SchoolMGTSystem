import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { HolidayService } from 'src/app/pages/Admin/Holiday/service/holiday.service';
import { NoticeBoardService } from 'src/app/pages/Admin/Notice-Board/noticeboardService';
import { UserService } from 'src/app/pages/Admin/Users/Services/user.service';
import { StandardService } from 'src/app/pages/Admin/standard/service/standard.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  dtsHoliday: Array<any> = [];
  dtsCalenderHoliday: Array<any> = [];
  zoomLevels: string[] = ['month', 'year', 'decade', 'century'];
  getCellCssClass({ date, view }) {
    let cssClass = '';

    if (view === 'month') {
      if (!date) {
        cssClass = 'week-number';
      } else {
        this.dtsCalenderHoliday.forEach((item: any) => {
          if (date.getDate() === item[0] && date.getMonth() === item[1]) {
            cssClass = 'holiday';
            return false;
          }
          return '';
        });
        if (this.isWeekend(date)) {
          cssClass = 'weekend';
        }
      }
    }

    return cssClass;
  }

  // holidays: any = [
  //   [1, 0],
  //   [4, 6],
  //   [25, 11],
  // ];

  isDateMatch(sdate, edate) {
    if (new Date(sdate).getDate() == new Date(edate).getDate()) {
      return false;
    } else {
      return true;
    }
  }

  isWeekend(date) {
    const day = date.getDay();
    return day === 0;
  }
  NoticeList:any[];
  datasource: Array<any> = [
    this.userser.getAllUserSummary(),
    this.StandSer.GetAllStandardForCharts(),
    this.holidayser.GetForDashboard(),
    this.notice.getAllNotice(),

  ];

  ngOnInit(): void {
    this.InitData();
  }

  constructor(
    private userser: UserService,
    private StandSer: StandardService,
    private holidayser: HolidayService,
    private notice:NoticeBoardService
  ) {}

  InitData() {
    forkJoin(this.datasource).subscribe((res: any) => {
      this.countAnimation(res[0]);
      this.StudentChartDatasorce = res[1];
      this.dtsHoliday = res[2];
      this.NoticeList =res[3];
      this.getCalenderDatasource();
    });
  }

  getCalenderDatasource() {
    this.dtsHoliday.forEach((item) => {
      if (item.endDate == null || item.endDate == item.startDate) {
        var month = new Date(item.startDate).getMonth();
        var date = new Date(item.startDate).getDate();
        this.dtsCalenderHoliday.push([date, month]);
      } else {
        var sdate = new Date(item.startDate);
        var edate = new Date(item.endDate);
        while (sdate < edate) {
          var month = sdate.getMonth();
          var date = sdate.getDate();
          // if (sdate.getDay() != 0) {
          this.dtsCalenderHoliday.push([date, month]);
          sdate.setDate(sdate.getDate() + 1);
          // }
        }
      }
    });
    console.log(this.dtsCalenderHoliday);
  }

  // ================================== card  =========================================

  AdminCount: number = 0;
  TeacherCount: number = 0;
  StudentCount: number = 0;
  StaffCount: number = 0;

  // =================================students chart =====================================

  StudentChartDatasorce: Array<any> = [];
  xAxisLabel = 'Students';
  colorSchema = 'picnic';
  customColors = [
    { name: 'Std :1', value: '#6633CC' },
    { name: 'Std :2', value: '#E74C3C' },
    { name: 'Std :3', value: '#8E44AD' },
    { name: 'Std :4', value: '#27AE60 ' },
  ];

  // customColors = (value) => {
  //   console.log(value);
  //   return '#6633CC';
  // };
  yAxisLabel = 'Class';

  // StudentChartDatasorce = [
  //   {
  //     name: 'Std : 1',
  //     value: 20,
  //   },
  //   {
  //     name: 'Std : 2',
  //     value: 25,
  //   },
  //   {
  //     name: 'Std : 3',
  //     value: 24,
  //   },
  //   {
  //     name: 'Std : 4',
  //     value: 20,
  //   },
  //   {
  //     name: 'Std : 5',
  //     value: 28,
  //   },
  //   {
  //     name: 'Std : 6',
  //     value: 30,
  //   },
  //   {
  //     name: 'Std : 7',
  //     value: 45,
  //   },
  // ];

  // Count Functionality
  public countAnimation(CountSummary) {
    console.log(CountSummary);

    let studentInterval = setInterval(() => {
      this.StudentCount += 1;
      if (this.StudentCount >= CountSummary.studentCount) {
        clearInterval(studentInterval);
      }
    }, 100);

    let TecaherCountInterval = setInterval(() => {
      this.TeacherCount++;
      if (this.TeacherCount >= CountSummary.teacherCount) {
        clearInterval(TecaherCountInterval);
      }
    }, 100);

    let AdminCountInterval = setInterval(() => {
      this.AdminCount++;
      if (this.AdminCount >= CountSummary.allUser) {
        clearInterval(AdminCountInterval);
      }
    }, 100);

    let StaffCountInterval = setInterval(() => {
      this.StaffCount++;
      if (this.StaffCount === CountSummary.allStaffCount) {
        clearInterval(StaffCountInterval);
      }
    }, 100);
  }

  func(name) {
    console.log(name);
    return name;
  }
}
