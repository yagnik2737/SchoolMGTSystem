import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { UserService } from 'src/app/pages/Admin/Users/Services/user.service';
import { StandardService } from 'src/app/pages/Admin/standard/service/standard.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  datasource: Array<any> = [
    this.userser.getAllUserSummary(),
    this.StandSer.GetAllStandardForCharts(),
  ];

  ngOnInit(): void {
    this.InitData();
  }

  constructor(
    private userser: UserService,
    private StandSer: StandardService
  ) {}

  InitData() {
    forkJoin(this.datasource).subscribe((res: any) => {
      this.countAnimation(res[0]);
      this.StudentChartDatasorce = res[1];
      console.log(res[1]);
    });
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
