import { Component, ComponentFactoryResolver, ComponentRef, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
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

@Component({
  selector: 'app-result-mark-config',
  templateUrl: './result-mark-config.component.html',
  styleUrls: ['./result-mark-config.component.scss'],
})
export class ResultMarkConfigComponent extends DetailBase implements OnInit {
  public ResultDetailComponent: ComponentRef<ResultDetailComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  TotalMarks: any = 0;
  dtsstd: Array<any> = [];
  dtsSchedual: Array<any> = [];
  dtsSub: Array<any> = [];
  dtsSubjects: Array<any> = [];
  ngOnInit(): void {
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
          for (var i = 1; i < 8; i++) {
            console.log(res[`s${i}id`], res[`s${1}tmarks`]);
            var subDetail = {
              sid: res[`s${i}id`],
              smark: res[`s${1}tmarks`],
            };
            this.dtsSub.push(subDetail);
          }
          console.log(this.dtsSub);
        });
    }
  }

  constructor(
    private ngxspinner: NgxSpinnerService,
    private stdser: StandardService,
    private schedualser: EShedualService,
    private resservice: ResultService,
    private subservice: SubjectService,
    private fb: FormBuilder,
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    super(ngxspinner);
  }

  rForm = this.fb.group({
    schedualId: [null, Validators.required],
    stdId: [null, Validators.required],
    isPublished: [false],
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
    this.ResultDetailComponent = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      ResultDetailComponent
    );
    const detailInstance = this.ResultDetailComponent.instance;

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
