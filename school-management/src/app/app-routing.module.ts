import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './shared/login/login.component';
import { AuthGuardService } from './global/services/auth-guard.service';
import { UserListComponent } from './pages/Admin/Users/List/user-list.component';
import { SubjectListComponent } from './pages/Admin/subject/subject-list/subject-list.component';
import { StudentListComponent } from './pages/Admin/Students/List/student-list.component';
import { GallaryListComponent } from './shared/Gallary/gallary-list/gallary-list.component';
import { ESchedualListComponent } from './pages/Admin/Exam-Schedual/eschedual-list/eschedual-list.component';
import { TeacherListComponent } from './pages/Admin/Teacher/List/teacher-list.component';
import { ProfileComponent } from './pages/Admin/Profile/profile.component';
import { HomeComponent } from './shared/home/home.component';
import { DashboardComponent } from './shared/dashboard/dashboard.component';
import { StudentProfileComponent } from './pages/Admin/Students/student-profile/student-profile.component';
import { TeacherProfileComponent } from './pages/Admin/Teacher/teacher-profile/teacher-profile.component';
import { NoticeListComponent } from './pages/Admin/Notice-Board/notice-list/notice-list.component';
import { HolidayListComponent } from './pages/Admin/Holiday/holiday-list/holiday-list.component';
import { ResultListComponent } from './pages/Admin/results/result-list/result-list.component';
import { ExamResultsComponent } from './pages/Admin/Students/exam-results/exam-results.component';
import { FeesPaymentComponent } from './pages/Admin/Fees/fees-payment/fees-payment.component';
import { FeesAmountListComponent } from './pages/Admin/Fees/fees-amount-list/fees-amount-list.component';
import { FeesPaymentAdminComponent } from './pages/Admin/Fees/fees-payment-admin/fees-payment-admin.component';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: LoginComponent, canActivate: [AuthGuardService] },
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'Users',
    component: UserListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'Student',
    component: StudentListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'Teacher',
    component: TeacherListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'fees',
    component: FeesPaymentComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'admin-fees',
    component: FeesPaymentAdminComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'fees-amount-list',
    component: FeesAmountListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'Subjects',
    component: SubjectListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'gallary',
    component: GallaryListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'holiday',
    component: HolidayListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'notice-board',
    component: NoticeListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'exam-schedual',
    component: ESchedualListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'Clerk-profile',
    component: ProfileComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'student-profile',
    component: StudentProfileComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'teacher-profile',
    component: TeacherProfileComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'student-result',
    component: ResultListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'exam-result',
    component: ExamResultsComponent,
    canActivate: [AuthGuardService],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
