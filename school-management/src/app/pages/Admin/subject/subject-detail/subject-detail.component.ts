import { Component, HostListener, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { SubjectService } from '../service/subject.service';
import { GlobalClass } from 'src/app/global/helpers/globalClass';
import { forkJoin } from 'rxjs';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { UserProfileService } from 'src/app/global/services/user-profile.service';

@Component({
  selector: 'app-subject-detail',
  templateUrl: './subject-detail.component.html',
  styleUrls: ['./subject-detail.component.scss'],
})
export class SubjectDetailComponent extends DetailBase implements OnInit {
  standards: Array<any> = [];
  rForm: FormGroup;
  subjectId: any;
  popupToolbarItems: Array<any> = [];

  constructor(
    public spin: NgxSpinnerService,
    private fb: FormBuilder,
    public Service: SubjectService,
    public global: GlobalClass,
    private user: UserProfileService
  ) {
    super(spin);
  }

  ngOnInit(): void {
    this.initPopupToolbarItems();
    this.initForm();
  }

  initForm() {
    this.rForm = this.fb.group({
      id: new FormControl(0),
      name: new FormControl(null),
      standards: new FormControl(null),
      createdById: new FormControl(this.user.UserId),
      isActive: new FormControl(true),
      modifiedById: new FormControl(this.subjectId > 0 ? this.user.UserId : 0),
    });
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
      new ButtonOptions('', true, this.onBtnSaveClick, this.isDataProcessing),
      new ButtonOptions('', false, null, this.isDataProcessing),
      new ButtonOptions('', false, null, this.isDataProcessing)
    );
  }

  initData() {
    this.popupVisible = true;

    const datasource = [this.Service.getStandard()];
    if (this.subjectId > 0) {
      datasource.push(this.Service.getSubjectById(this.subjectId));
    }

    forkJoin(datasource).subscribe((res: any) => {
      if (res != null) {
        this.standards = res[0];

        if (this.subjectId > 0) {
          this.global.set_Value_From_Object_To_rForm(res[1], this.rForm);
          let arrStandards = this.global.GetArrayFromCSV(
            this.rForm.value.standards
          );
          this.rForm.controls['standards'].setValue(arrStandards);
          console.log(this.rForm.value);
        }
      }
    });
  }

  onBtnCancelClick = () => {};

  onBtnSaveClick = () => {
    if (this.rForm.valid) {
      let strCsv = this.global.getCSVFromStringArray(
        this.rForm.value.standards
      );
      this.rForm.controls['standards'].setValue(strCsv);
      this.rForm.controls['modifiedById'].setValue(this.user.UserId);
      this.Service.InsertUpdateSubject(this.rForm.value).subscribe(
        (res: any) => {
          if (res.success) {
            this.popupVisible = false;
            this.isDataSaved = true;
            CustomDialogHelper.notifySuccessMsg(res.message);
          }
        }
      );
    } else {
      CustomDialogHelper.notifyErrorMsg('Please Fill all Required Fields');
    }
  };

  onPopupHiding(e: any) {}
  @HostListener('window:resize', ['$event'])
  public onLookupPopupInitialized(e) {
    if (window.innerWidth > 767 && window.innerWidth < 991) {
      this.popupWidth = 500;
      this.popupHeight = 'auto';
    } else if (window.innerWidth > 991) {
      this.popupWidth = 800;
      this.popupHeight = 'auto';
    } else {
      this.popupWidth = window.innerWidth - 15;
      this.popupHeight = 'auto';
    }
  }
}
