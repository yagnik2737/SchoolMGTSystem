import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {
  DxButtonModule,
  DxLoadPanelModule,
  DxDataGridModule,
  DxTemplateModule,
  DxToolbarModule,
  DxDrawerModule,
  DxScrollViewModule,
  DxTreeViewModule,
  DevExtremeModule,
  DxDropDownBoxModule,
  DxSelectBoxModule,
  DxCheckBoxModule,
  DxContextMenuModule,
  DxTabsModule,
  DxFormModule,
  DxPopupModule,
  DxResponsiveBoxModule,
  DxNumberBoxModule,
  DxRadioGroupModule,
  DxListModule,
  DxTreeListModule,
  DxFileUploaderModule,
  DxTextBoxModule,
  DxTagBoxModule,
  DxTextAreaModule,
  DxDateBoxModule,
  DxValidatorModule,
  DxValidationGroupModule,
  DxColorBoxModule,
  DxSwitchModule,
  DxTabPanelModule,
} from 'devextreme-angular';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SideNavComponent } from './layout/side-nav/side-nav.component';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserPanelComponent } from './layout/user-panel/user-panel.component';
import { UserHomeComponent } from './layout/user-home/user-home.component';
import { LoginComponent } from './shared/login/login.component';
import { AuthService } from './shared/login/services/auth.service';
import { SystemStateService } from './global/helpers/system-state.service';
import { ScreenService } from './global/services/screen.service';
import { UserProfileService } from './global/services/user-profile.service';
import { AuthGuardService } from './global/services/auth-guard.service';
import { NgxSpinnerModule } from 'ngx-spinner';
import { UserService } from './pages/Admin/Users/Services/user.service';
import { GridListHelper } from './global/helpers/GridListHelper';
import { UserListComponent } from './pages/Admin/Users/List/user-list.component';
import { UserDetailComponent } from './pages/Admin/Users/Detail/user-detail.component';
import { AdreessService } from './global/services/adreess.service';
import { GlobalClass } from './global/helpers/globalClass';
import { CustomDialogHelper } from './global/helpers/custom-dialog.helper';
import { PdfViewerComponent } from './shared/pdf-viwer/pdf-viewer/pdf-viewer.component';
import { PdfJsViewerModule } from 'ng2-pdfjs-viewer';
import { SystemSpinnerComponent } from './shared/system-spinner/system-spinner.component';
import { SubjectListComponent } from './pages/Admin/subject/subject-list/subject-list.component';
import { SubjectDetailComponent } from './pages/Admin/subject/subject-detail/subject-detail.component';
import { StudentDetailComponent } from './pages/Admin/Students/Detail/student-detail.component';
import { StudentListComponent } from './pages/Admin/Students/List/student-list.component';
import { GallaryListComponent } from './shared/Gallary/gallary-list/gallary-list.component';
import { GallaryDetailComponent } from './shared/Gallary/gallary-detail/gallary-detail.component';
import { ESchedualListComponent } from './pages/Admin/Exam-Schedual/eschedual-list/eschedual-list.component';
import { ESchedualDetailComponent } from './pages/Admin/Exam-Schedual/eschedual-detail/eschedual-detail.component';
import { EShedualService } from './pages/Admin/Exam-Schedual/services/eshedual.service';
import { EshedualAttechComponent } from './pages/Admin/Exam-Schedual/Action/eshedual-attech/eshedual-attech.component';
import { ChangePasswordComponent } from './shared/change-password/change-password.component';
import { ProfileComponent } from './pages/Admin/Profile/profile.component';
import { HomeComponent } from './shared/home/home.component';
import { DashboardComponent } from './shared/dashboard/dashboard.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { TeacherDetailComponent } from './pages/Admin/Teacher/Detail/teacher-detail.component';
import { TeacherListComponent } from './pages/Admin/Teacher/List/teacher-list.component';
import { NgxTypedJsModule } from 'ngx-typed-js';
import { StudentProfileComponent } from './pages/Admin/Students/student-profile/student-profile.component';
import { TeacherProfileComponent } from './pages/Admin/Teacher/teacher-profile/teacher-profile.component';
import { StandardComponent } from './pages/Admin/standard/standard.component';
import { NoticeListComponent } from './pages/Admin/Notice-Board/notice-list/notice-list.component';
import { HolidayListComponent } from './pages/Admin/Holiday/holiday-list/holiday-list.component';
import { HolidayDetailComponent } from './pages/Admin/Holiday/holiday-detail/holiday-detail.component';
import { WhatsappUsComponent } from './shared/whatsapp-us/whatsapp-us.component';
import { ResultListComponent } from './pages/Admin/results/result-list/result-list.component';
import { ResultMarkConfigComponent } from './pages/Admin/results/result-mark-config/result-mark-config.component';
import { NoticeDetailsComponent } from './pages/Admin/Notice-Board/notice-details/notice-details.component';
import { ResultDetailComponent } from './pages/Admin/results/result-detail/result-detail.component';
import { ResultService } from './pages/Admin/results/result.service';
import { ExamResultsComponent } from './pages/Admin/Students/exam-results/exam-results.component';
import { FeesPaymentComponent } from './pages/Admin/Fees/fees-payment/fees-payment.component';
import { FeesAmountListComponent } from './pages/Admin/Fees/fees-amount-list/fees-amount-list.component';
import { FeeAmountDetailComponent } from './pages/Admin/Fees/fee-amount-detail/fee-amount-detail.component';
import { FeesPaymentAdminComponent } from './pages/Admin/Fees/fees-payment-admin/fees-payment-admin.component';
import { FeePayAdminDetailComponent } from './pages/Admin/Fees/fee-pay-admin-detail/fee-pay-admin-detail.component';

@NgModule({
  declarations: [
    AppComponent,
    SideNavComponent,

    UserPanelComponent,
    UserHomeComponent,
    LoginComponent,
    UserListComponent,
    UserDetailComponent,
    PdfViewerComponent,
    SystemSpinnerComponent,
    SubjectListComponent,
    SubjectDetailComponent,
    StudentDetailComponent,
    StudentListComponent,
    GallaryListComponent,
    GallaryDetailComponent,
    ESchedualListComponent,
    ESchedualDetailComponent,
    EshedualAttechComponent,
    TeacherDetailComponent,
    TeacherListComponent,
    ProfileComponent,
    ChangePasswordComponent,
    HomeComponent,
    DashboardComponent,
    StudentProfileComponent,
    TeacherProfileComponent,
    StandardComponent,
    NoticeListComponent,
    HolidayListComponent,
    HolidayDetailComponent,
    NoticeDetailsComponent,
    WhatsappUsComponent,
    ResultListComponent,
    ResultMarkConfigComponent,
    ResultDetailComponent,
    ExamResultsComponent,
    FeesPaymentComponent,
    FeesAmountListComponent,
    FeeAmountDetailComponent,
    FeesPaymentAdminComponent,
    FeePayAdminDetailComponent,
  ],
  imports: [
    DevExtremeModule,
    CommonModule,
    FormsModule,
    DxDataGridModule,
    DxDropDownBoxModule,
    DxButtonModule,
    DxTabsModule,
    DxSelectBoxModule,
    DxCheckBoxModule,
    DxContextMenuModule,
    DxFormModule,
    DxPopupModule,
    // NgApexchartsModule,
    DxScrollViewModule,
    DxResponsiveBoxModule,
    DxNumberBoxModule,
    DxRadioGroupModule,
    DxListModule,
    DxTreeListModule,
    DxFileUploaderModule,
    DxTextBoxModule,
    DxTagBoxModule,
    DxTextAreaModule,
    DxDateBoxModule,
    DxTreeViewModule,
    DxValidatorModule,
    DxValidationGroupModule,
    DxColorBoxModule,
    DxSwitchModule,
    BrowserAnimationsModule,
    NgxChartsModule,
    DxToolbarModule,
    // DxFileUploaderModule,
    DxTabPanelModule,
    DxTemplateModule,
    DxLoadPanelModule,
    // DxHtmlEditorModule,
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    NgxSpinnerModule,
    FormsModule,
    ReactiveFormsModule,
    // EmailEditorModule,
    // NgApexchartsModule,
    PdfJsViewerModule,
    // NgxDropzoneModule,
    // NgxQRCodeModule,
    NgxTypedJsModule,
  ],
  providers: [
    AuthService,
    SystemStateService,
    ScreenService,
    UserProfileService,
    AuthGuardService,
    ResultService,
    UserService,
    EShedualService,
    GridListHelper,
    AdreessService,
    GlobalClass,
    CustomDialogHelper,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
