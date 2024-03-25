import {
  Component,
  ComponentFactoryResolver,
  ComponentRef,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { GlobalClass } from 'src/app/global/helpers/globalClass';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { AdreessService } from 'src/app/global/services/adreess.service';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { PdfViewerComponent } from 'src/app/shared/pdf-viwer/pdf-viewer/pdf-viewer.component';
import { SubjectService } from '../../subject/service/subject.service';
import { StudentService } from '../studentService';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-student-detail',
  templateUrl: './student-detail.component.html',
  styleUrls: ['./student-detail.component.scss'],
})
export class StudentDetailComponent extends DetailBase implements OnInit {
  public pdfViewerComponentRef: ComponentRef<PdfViewerComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  public IsViewOnly: any = false;
  public popupToolbarItems: any[];
  public rForm: FormGroup;
  public DocForm: FormGroup;
  public dtsStates: any = [];
  public StudentId: number = 0;
  public dtsCitys: any = [];
  standards: any = [];
  now: Date = new Date();
  min: Date = new Date(1980, 0, 1);
  constructor(
    private componentFactoryResolver: ComponentFactoryResolver,
    public spinnerser: NgxSpinnerService,
    public fb: FormBuilder,
    public AddressSer: AdreessService,
    public global: GlobalClass,
    public dialoghelper: CustomDialogHelper,
    public standerd: SubjectService,
    public service: StudentService,
    public userprofileser: UserProfileService
  ) {
    super(spinnerser);
  }

  ngOnInit(): void {
    this.rForm = this.fb.group({
      id: new FormControl(0),
      firstName: new FormControl(null, Validators.required),
      lastName: new FormControl(null, Validators.required),
      middleName: new FormControl(null),
      emailAddress: new FormControl(null, Validators.required),
      phoneNo: new FormControl(null, Validators.required),
      standardId: new FormControl(null, Validators.required),
      rollNo: new FormControl(null),
      stateId: new FormControl(null, Validators.required),
      cityId: new FormControl(null, Validators.required),
      bloodGroupId: new FormControl(null),
      genderId: new FormControl(null, Validators.required),
      age: new FormControl(null),
      div: new FormControl('A'),
      password: new FormControl(null),
      birthDate: new FormControl(null, Validators.required),
      isActive: new FormControl(true),
      createdById: new FormControl(null),
      address: new FormControl(null, Validators.required),
      pinCode: new FormControl(null),
      notes: new FormControl(null),
      img: new FormControl(null),
      byteImg: new FormControl(null),
      fatherName: new FormControl(null),
      motherName: new FormControl(null),
      fatherphoneNo: new FormControl(null),
      joiningDate: new FormControl(null, Validators.required),
    });

    this.DocForm = this.fb.group({
      id: new FormControl(0),
      studId: new FormControl(null),
      fileName: new FormControl(''),
      fileData: new FormControl(''),
      createdDate: new FormControl(null),
    });

    if (!this.IsViewOnly) {
      this.initPopupToolbarItems();
    }
    this.popupVisible = true;

    this.rForm.controls['stateId'].valueChanges.subscribe((res) => {
      this.AddressSer.GetAllCitiesBySID(res).subscribe((res) => {
        this.dtsCitys = res;
      });
    });
  }
  get fileName() {
    return this.DocForm.controls['fileName'].value;
  }
  get imgUrl() {
    return this.rForm.controls['byteImg'].value;
  }

  InitEditors() {
    this.popupVisible = true;

    const datasource = [this.standerd.getStandard()];
    datasource.push(this.AddressSer.GetAllState());

    if (this.StudentId > 0) {
      datasource.push(this.service.getStudentById(this.StudentId));
    }

    forkJoin(datasource).subscribe((res: any) => {
      if (res != null) {
        this.standards = res[0];
        this.dtsStates = res[1];
        if (this.StudentId > 0) {
          this.global.set_Value_From_Object_To_rForm(
            res[2].studentObj,
            this.rForm
          );
          this.global.set_Value_From_Object_To_rForm(
            res[2].attchmentObj,
            this.DocForm
          );
        }
      }
    });
    this.ToggleLoadingPanel(false);
  }

  public SetAgebybirthdate(event) {
    let timeDiff = Math.abs(Date.now() - new Date(event.value).getTime());
    let age = Math.floor(timeDiff / (1000 * 3600 * 24) / 365.25);
    this.rForm.controls['age'].setValue(age);
  }

  onDocumentChange(event: any) {
    if (event.target.files.length > 0) {
      var reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (_event) => {
        this.DocForm.controls['fileData'].setValue(reader.result);
        this.DocForm.controls['fileName'].setValue(event.target.files[0].name);
        console.log(reader.result);
      };
    }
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
      new ButtonOptions(
        'Save',
        true,
        this.onBtnSaveClick,
        this.isDataProcessing
      ),
      new ButtonOptions('', false, null, this.isDataProcessing),
      new ButtonOptions('', false, null, this.isDataProcessing)
    );
  }

  onBtnCancelClick = () => {
    this.popupVisible = false;
    this.isChangesDiscarded = true;
  };

  onBtnSaveClick = () => {
    this.onSave();
    // this.onBtnCancelClick,
    // this.onBtnCancelClick
  };

  onChange(event: any) {
    if (event.target.files.length > 0) {
      var reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (_event) => {
        this.rForm.controls['byteImg'].setValue(reader.result);
        this.rForm.controls['img'].setValue(event.target.files[0].name);
      };
    }
  }

  onSave = () => {
    if (super.isFormValid(this.rForm)) {
      this.ToggleLoadingPanel(true);
      this.isDataProcessing = true;

      let object = {
        studentObj: this.rForm.value,
        attchmentObj: this.DocForm.value,
      };

      this.service.InsertUpdateStudent(object).subscribe(
        (res: any) => {
          if (res.success) {
            this.isDataProcessing = false;
            super.ToggleLoadingPanel(false);
            this.isDataSaved = true;
            this.popupVisible = false;
            CustomDialogHelper.notifySuccessMsg(res.message);
          }
        },
        (error) => {
          this.ToggleLoadingPanel(false);
          CustomDialogHelper.notifyErrorMsg(error);
        }
      );
    } else {
      CustomDialogHelper.notifyErrorMsg('Please Fill all Required Fields');
    }
  };

  OnremoveFile() {
    this.DocForm.controls['fileName'].setValue('');
    this.DocForm.controls['fileData'].setValue('');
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
