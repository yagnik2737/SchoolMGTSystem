import { Component, ComponentFactoryResolver, ComponentRef, ViewChild, ViewContainerRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { AdreessService } from 'src/app/global/services/adreess.service';
import { PdfViewerComponent } from 'src/app/shared/pdf-viwer/pdf-viewer/pdf-viewer.component';
import { UserService } from '../../Users/Services/user.service';
import { GlobalClass } from 'src/app/global/helpers/globalClass';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { forkJoin } from 'rxjs';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { StudentService } from '../studentService';
import { SubjectService } from '../../subject/service/subject.service';
import { DxDataGridComponent, DxContextMenuComponent } from "devextreme-angular";

@Component({
  selector: 'app-student-profile',
  templateUrl: './student-profile.component.html',
  styleUrls: ['./student-profile.component.scss']
})
export class StudentProfileComponent extends DetailBase {
  public pdfViewerComponentRef: ComponentRef<PdfViewerComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  public dtsRole: any = [
    {
      id: 1,
      name: 'Administrator',
    },
    {
      id: 2,
      name: 'Clerk',
    },
  ];

  rForm: FormGroup;
  DocForm: FormGroup;
  public dtsStates: any = [];

  public dtsCitys: any = [];
  public dtsStandard: any = [];

  userID: any;
  public popupToolbarItems: any[];

  constructor(
    private componentFactoryResolver: ComponentFactoryResolver,
    public spinnerser: NgxSpinnerService,
    public fb: FormBuilder,
    public AddressSer: AdreessService,
    public service: StudentService,
    public globalclass: GlobalClass,
    public dialoghelper: CustomDialogHelper,
    public userprofileser: UserProfileService,
    public standard : SubjectService
  ) {
    super(spinnerser);
  }

  ngOnInit(): void {
    this.userID = this.userprofileser.UserId;
    this.InitForm();
    this.InitEditors();

    this.rForm.controls['stateId'].valueChanges.subscribe((res) => {
      this.AddressSer.GetAllCitiesBySID(res).subscribe((res) => {
        this.dtsCitys = res;
      });
    });
  }

  datasource = [this.AddressSer.GetAllState()];

  InitEditors() {
    if (this.userID > 0) {
      this.datasource.push(this.standard.getStandard())
      this.datasource.push(this.service.getStudentById(this.userID));
    }
    forkJoin(this.datasource).subscribe((res: any) => {
      this.dtsStates = res[0];
      console.log()
      this.dtsStandard = res[1];
      if (this.userID > 0) {
        this.globalclass.set_Value_From_Object_To_rForm(
          res[2].studentObj,
          this.rForm
        );
        this.globalclass.set_Value_From_Object_To_rForm(
          res[2].attchmentObj,
          this.DocForm
        );
      }
      this.popupVisible = true;
      super.ToggleLoadingPanel(false);
    });
  }

  InitForm() {
    this.rForm = this.fb.group({
      id: new FormControl(0),
      firstName: new FormControl(null),
      lastName: new FormControl(null),
      middleName: new FormControl(null),
      emailAddress: new FormControl(null),
      phoneNo: new FormControl(null),
      standardId: new FormControl(null),
      rollNo: new FormControl(null),
      stateId: new FormControl(null),
      cityId: new FormControl(null),
      bloodGroupId: new FormControl(null),
      genderId: new FormControl(null),
      age: new FormControl(null),
      div: new FormControl(null),
      password: new FormControl(null),
      birthDate: new FormControl(null),
      isActive: new FormControl(true),
      createdById: new FormControl(this.userprofileser.UserId),
      address: new FormControl(null),
      pinCode: new FormControl(null),
      notes: new FormControl(null),
      img: new FormControl(null),
      byteImg: new FormControl(null),
      fatherName: new FormControl(null),
      motherName: new FormControl(null),
      fatherphoneNo: new FormControl(null),
      joiningDate: new FormControl(null)

    });

    this.DocForm = this.fb.group({
      fileName: new FormControl(null),
      fileData: new FormControl(null)
    });
  }

  get fileName() {
    return this.DocForm.controls['fileName'].value;
  }

  get imgUrl() {
    return this.rForm.controls['byteImg'].value;
  }

  public SetAgebybirthdate(event) {
    let timeDiff = Math.abs(Date.now() - new Date(event.value).getTime());
    let age = Math.floor(timeDiff / (1000 * 3600 * 24) / 365.25);
    this.rForm.controls['age'].setValue(age);
  }

  onViewLTDocumentClick() {
    super.ToggleLoadingPanel(true);
    this.pdfViewerComponentRef = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      PdfViewerComponent
    );
    const detailInstance = this.pdfViewerComponentRef.instance;
    detailInstance.popupTitle =
      'Document View : ' + this.DocForm.controls['fileName'].value;
    detailInstance.pdfName = this.DocForm.controls['fileName'].value;
    detailInstance.pdfSrc = this.DocForm.controls['fileData'].value;
  }
}
