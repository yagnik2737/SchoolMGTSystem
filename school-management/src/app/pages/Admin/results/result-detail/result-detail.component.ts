import { Component, ComponentFactoryResolver, ComponentRef, Input, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { StandardService } from '../../standard/service/standard.service';
import { EShedualService } from '../../Exam-Schedual/services/eshedual.service';
import { ResultService } from '../result.service';
import { SubjectService } from '../../subject/service/subject.service';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { PdfViewerComponent } from 'src/app/shared/pdf-viwer/pdf-viewer/pdf-viewer.component';
import { StudentService } from '../../Students/studentService';
import { forkJoin } from 'rxjs';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';

@Component({
  selector: 'app-result-detail',
  templateUrl: './result-detail.component.html',
  styleUrls: ['./result-detail.component.scss']
})
export class ResultDetailComponent extends DetailBase implements OnInit {
  public popupToolbarItems: any[];
  @Input() standardId: any;
  @Input() TotalMarks: any;
  @Input() schedualId: any;
  isReadonly:boolean=false;
  rForm: FormGroup;
  dtsstd:any[]=[];
dtsSchedual:any[]=[];
dtsSubjects:any[]=[];
dtsStudents:any[]=[];
datasource:any[]=[];
  constructor(
    private ngxspinner: NgxSpinnerService,
    private stdser: StandardService,
    private schedualser: EShedualService,
    private resservice: ResultService,
    private subservice: SubjectService,
    private student: StudentService,
    private fb: FormBuilder,
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    super(ngxspinner);
  }

  ngOnInit(): void {
    this.rForm = this.fb.group({
      resultId: new FormControl(0),
      stdId: new FormControl(0),
      studentId: new FormControl(0),
      schedualId: new FormControl(0),
      m1: new FormControl(0),
      m2: new FormControl(0),
      m3: new FormControl(0),
      m4: new FormControl(0),
      m5: new FormControl(0),
      m6: new FormControl(0),
      m7: new FormControl(0),
      totalMarks: new FormControl(0),
      obtainMarks: new FormControl(0),
      persantage: new FormControl(0),
      decision: new FormControl(null),
      grad: new FormControl(null),
      studentName:new FormControl(null),
      div:new FormControl(null)
    });
    if(this.standardId > 0){
      this.rForm.controls['stdId'].setValue(this.standardId);
    }
    if(this.schedualId > 0){
      this.rForm.controls['schedualId'].setValue(this.schedualId);
    }
    this.initPopupToolbarItems();
    this.popupVisible = true;
  }

  initdata() {
    var datasource = [
      this.stdser.getAllStandards(),
      this.schedualser.getAllScheduals(),
      this.subservice.getAllSubject(),
      this.student.getAllStudent(this.standardId),
      this.resservice.GetAllResults(this.standardId,this.schedualId,this.TotalMarks)
    ];
    forkJoin(datasource).subscribe((res: any) => {
      this.dtsstd = res[0];
      this.dtsSchedual = res[1];
      this.dtsSubjects = res[2];
      this.dtsStudents = res[3];
      this.datasource = res[4];
      console.log(this.datasource)
    });
    this.popupVisible = true;
  }
  logEvent(event){
    let rowIndex = event.prevRowIndex > 0 ? event.prevRowIndex : event.newRowIndex;
    let cellIndex = event.prevColumnIndex > 0 ? event.prevColumnIndex : event.newColumnIndex;
    setTimeout(() => {
      if(event.rows != null && event.rows.length > 0){
        event.rows.forEach((ele,idx) => {
          if(idx == rowIndex){
            if(ele.values != null && ele.values.length > 0){
              this.setResultDetails(ele)
            }
          }
        })
      }
    },0)
  }

  setResultDetails(detail){
    if(detail != null){
      let totalObtMark = 0;
      let totalMarks = detail.data.totalMarks;
      let decision = "Fail"
      detail.values.forEach((ele,i) =>{
        if(i != 0 && i < 8){
          totalObtMark += ele;
        }
      });
      if(totalObtMark > 0 && totalMarks > 0){
        this.datasource.forEach(ele => {
          if(ele.studentId == detail.data.studentId){
            ele.obtainMarks = totalObtMark;
            ele.persantage = totalObtMark * 100 / totalMarks;
            ele.decision = ele.persantage > 33 && ele.m1 > 33 && ele.m2 > 33 && ele.m3 > 33 && ele.m4 > 33 && ele.m5 > 33 && ele.m6 > 33 && ele.m7 > 33 ? "Pass" : "Fail";
            ele.grad = ele.persantage > 90 ? "A+" : ele.persantage > 80 && ele.persantage < 90  ? "A" : ele.persantage > 70 && ele.persantage < 80  ? "B" : ele.persantage > 60 && ele.persantage < 70  ? "C" : ele.persantage > 50 && ele.persantage < 60  ? "D" : ele.persantage > 40 && ele.persantage < 50  ? "E" : ""
          }
        })
      }

    }
    console.log(detail,this.datasource)
  }

  getStudentName(studentId){
   if(studentId != null){
    let student = this.dtsStudents.find(a => a.id == studentId)
    return student.firstName;
  } else return null;
    // this.getMarksValue()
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
        'Save',
        true,
        this.onBtnSaveClick,
        this.isDataProcessing
      ),
      new ButtonOptions('', false, null, this.isDataProcessing)
    );
  };

  customizeValue(data){
    return `Percentage : %${data.value * 100 / 700}` 
  }

  calculateSelectedRow(option){
    return `Percentage : %${option.value / 100 * 700}`
  }

  getSubjectName(sid){
    return this.dtsSubjects.find(ar => ar.id == sid).name;
  }
  getMarksValue() {
    if (
      this.rForm.controls['stdId'].value != null &&
      this.rForm.controls['schedualId'].value != null
    ) {
      this.datasource = [];
      this.resservice
        .getResultMarks(
          this.rForm.controls['stdId'].value,
          this.rForm.controls['schedualId'].value
        )
        .subscribe((res: any) => {
          console.log(res)
          for (var i = 1; i < 8; i++) {
            if (res[`s${i}id`] != 0) {
              var subDetail = {
                sid: res[`s${i}id`],
                smark: Number(res[`s${i}tmarks`]),
                obtmark: 0
              };
              this.datasource.push(subDetail);
              console.log(this.datasource)
            }
          }
        });
    }
  }


  onBtnCancelClick = () => {
    this.popupVisible = false;
  };

  onBtnSaveClick = () => {
    this.resservice.InsertUpdateRuselt(this.datasource).subscribe(res => {
        this.popupVisible =false
        CustomDialogHelper.notifySuccessMsg("Result Updated Successfully!!..");
    },error =>{
      CustomDialogHelper.notifyErrorMsg("Somthing went wrong please try again.")
    })

   }

}
