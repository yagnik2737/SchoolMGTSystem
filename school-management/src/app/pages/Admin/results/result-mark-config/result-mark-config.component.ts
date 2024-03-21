import {
  Component,
  ComponentFactoryResolver,
  ComponentRef,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { StandardService } from '../../standard/service/standard.service';
import { EShedualService } from '../../Exam-Schedual/services/eshedual.service';
import { forkJoin } from 'rxjs';
import { SubjectService } from '../../subject/service/subject.service';
import { ResultService } from '../result.service';
import { FormBuilder, Validators } from '@angular/forms';
import { ResultDetailComponent } from '../result-detail/result-detail.component';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { GlobalClass } from 'src/app/global/helpers/globalClass';

@Component({
  selector: 'app-result-mark-config',
  templateUrl: './result-mark-config.component.html',
  styleUrls: ['./result-mark-config.component.scss'],
})
export class ResultMarkConfigComponent extends DetailBase implements OnInit {
  public ResultDetailComponent: ComponentRef<ResultDetailComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  TotalMarks: any;
  dtsstd: Array<any> = [];
  dtsSchedual: Array<any> = [];
  dtsSub: Array<any> = [];
  dtsSubjects: Array<any> = [];
  iscontrolDesable: boolean = false;
  RoleId: any = '0';

  constructor(
    public global: GlobalClass,
    private ngxspinner: NgxSpinnerService,
    private stdser: StandardService,
    private schedualser: EShedualService,
    private resservice: ResultService,
    private subservice: SubjectService,
    private fb: FormBuilder,
    public userproser: UserProfileService,
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    super(ngxspinner);
  }

  ngOnInit(): void {
    this.RoleId = this.userproser.RoleId;
    this.initPopupToolbarItems();
    this.rForm.controls['stdId'].valueChanges.subscribe((res: any) => {
      this.getMarksValue();
    });
    this.rForm.controls['schedualId'].valueChanges.subscribe((res: any) => {
      this.getMarksValue();
    });
  }

  getMarksValue() {
    if (
      this.rForm.controls['stdId'].value != null &&
      this.rForm.controls['schedualId'].value != null
    ) {
      this.dtsSub = [];
      this.resservice
        .getResultMarks(
          this.rForm.controls['stdId'].value,
          this.rForm.controls['schedualId'].value
        )
        .subscribe((res: any) => {
          this.rForm.controls['id'].setValue(res.id);
          for (var i = 1; i < 8; i++) {
            if (res[`s${i}id`] != 0) {
              var subDetail = {
                sid: res[`s${i}id`],
                smark: res[`s${i}tmarks`],
              };
              this.dtsSub.push(subDetail);
            }
          }
          console.log(this.dtsSub, 'dtsSub');
        });
    }
  }

  rForm = this.fb.group({
    id: [0],
    schedualId: [null, Validators.required],
    stdId: [null, Validators.required],
    isPublished: [false],
    createdDate: [new Date()],
    createdById: [this.userproser.UserId],
  });

  InitEditors() {
    var datasource = [
      this.stdser.getAllStandards(),
      this.schedualser.getAllScheduals(),
      this.subservice.getAllSubject(),
    ];
    forkJoin(datasource).subscribe((res: any) => {
      this.dtsstd = res[0];
      this.dtsSchedual = res[1];
      this.dtsSubjects = res[2];
    });
    this.popupVisible = true;
  }
  public popupToolbarItems: any[];
  public customizeValue(data) {
    this.TotalMarks = data.value;
    return `Total Marks : ${data.value}`;
  }

  private initPopupToolbarItems(): void {
    this.popupToolbarItems = super.getTrowserToolbarItems(
      new ButtonOptions('', false, null),
      new ButtonOptions(
        'Cancel',
        true,
        this.onBtnCancelClick,
        this.isDataProcessing
      ),
      new ButtonOptions('', false, null, this.isDataProcessing),

      new ButtonOptions('', false, null, this.isDataProcessing),
      new ButtonOptions(
        'Next',
        true,
        this.onBtnSaveClick,
        this.isDataProcessing
      ),
      new ButtonOptions('', false, null, this.isDataProcessing)
    );
  }

  onBtnCancelClick = () => {
    this.popupVisible = false;
  };

  onBtnSaveClick = () => {
    if (this.rForm.valid) {
      if (this.dtsSub.length >= 5) {
        var dto = {
          id: this.rForm.controls['id'].value,
          stdId: Number(this.rForm.controls['stdId'].value),
          schedualId: Number(this.rForm.controls['schedualId'].value),
          s1id: this.dtsSub[0]?.sid,
          s1tmarks: String(this.dtsSub[0]?.smark),
          s2id: this.dtsSub[1]?.sid,
          s2tmarks: String(this.dtsSub[1]?.smark),
          s3id: this.dtsSub[2]?.sid,
          s3tmarks: String(this.dtsSub[2].smark),
          s4id: this.dtsSub[3]?.sid,
          s4tmarks: String(this.dtsSub[3].smark),
          s5id: this.dtsSub[4]?.sid,
          s5tmarks: String(this.dtsSub[4].smark),
          s6id: this.dtsSub[5]?.sid == undefined ? null : this.dtsSub[5].sid,
          s6tmarks: String(this.dtsSub[5].smark),
          s7id: this.dtsSub[6].sid,
          s7tmarks: String(
            this.dtsSub[6] != null ? this.dtsSub[6].smark : null
          ),
          isPublished: this.rForm.controls['isPublished'].value,
          createdById: this.userproser.UserId,
          updatedById: this.userproser.UserId,
        };

        this.resservice.InsertUpdateMarks(dto).subscribe((res: any) => {
          if (res.success) {
            var tmarks = 0;
            this.dtsSub.forEach((ele: any) => {
              tmarks += Number(ele.smark);
            });
            this.isDataSaved = true;
            CustomDialogHelper.notifySuccessMsg(res.message);
            this.ResultDetailComponent = ComponentHelper.addComponent(
              this.componentFactoryResolver,
              this.componentContainer,
              ResultDetailComponent
            );
            const detailInstance = this.ResultDetailComponent.instance;
            detailInstance.popupTitle = 'Result Configration';
            detailInstance.details = dto;

            let ids: string = '';
            this.dtsSub.forEach((ele) => {
              if (ele.sid > 0) {
                ids += String(ele.sid) + ',';
              }
            });

            this.subservice
              .getSubjectNameByIds(ids.substring(0, ids.length - 1))
              .subscribe((res: any) => {
                detailInstance.dtsSubject = this.global.GetArrayFromCSV(
                  res.name
                );
              });

            detailInstance.TotalMarks = tmarks;
            detailInstance.standardId = this.rForm.value.stdId;
            detailInstance.schedualId = this.rForm.value.schedualId;
            detailInstance.initdata();
          }
        });
      } else {
        CustomDialogHelper.notifyErrorMsg(
          'Minimum 5 Subject Required For Generate Reult please Configure Subjects!!'
        );
      }
    } else {
      CustomDialogHelper.notifyErrorMsg('Please Fill All Required Fields');
    }

    // detailInstance.popupTitle = 'Result Total Marks';

    // detailInstance.InitEditors();

    // detailInstance.popupHiddenEvent.subscribe((response) => {
    //   this.isDataProcessing = false;
    //   super.ToggleLoadingPanel(false);
    //   if (detailInstance.isDataSaved) {
    //     this.InitEditor();
    //   }
    //   ComponentHelper.removeComponent(
    //     this.componentContainer,
    //     this.ResultDetailComponent
    //   );
    // });
  };
}
