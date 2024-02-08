import {
  Component,
  ComponentFactoryResolver,
  ComponentRef,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import DataSource from 'devextreme/data/data_source';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { AdreessService } from 'src/app/global/services/adreess.service';
import { UserService } from '../Services/user.service';
import { forkJoin } from 'rxjs';
import { GlobalClass } from 'src/app/global/helpers/globalClass';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { PdfViewerComponent } from 'src/app/shared/pdf-viwer/pdf-viewer/pdf-viewer.component';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { UserProfileService } from 'src/app/global/services/user-profile.service';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.scss'],
})
export class UserDetailComponent extends DetailBase implements OnInit {
  public pdfViewerComponentRef: ComponentRef<PdfViewerComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  now: Date = new Date();
  min: Date = new Date(1980, 0, 1);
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
  now: Date = new Date();
  min: Date = new Date(1980, 0, 1);

  userID: any;
  public popupToolbarItems: any[];

  constructor(
    private componentFactoryResolver: ComponentFactoryResolver,
    public spinnerser: NgxSpinnerService,
    public fb: FormBuilder,
    public AddressSer: AdreessService,
    public UserSer: UserService,
    public globalclass: GlobalClass,
    public dialoghelper: CustomDialogHelper,
    public userprofileser: UserProfileService
  ) {
    super(spinnerser);
  }

  ngOnInit(): void {
    this.initPopupToolbarItems();
    this.InitForm();

    this.rForm.controls['stateId'].valueChanges.subscribe((res) => {
      this.AddressSer.GetAllCitiesBySID(res).subscribe((res) => {
        this.dtsCitys = res;
      });
    });
  }

  datasource = [this.AddressSer.GetAllState()];

  InitEditors() {
    if (this.userID > 0) {
      this.datasource.push(this.UserSer.getUserById(this.userID));
    }
    forkJoin(this.datasource).subscribe((res: any) => {
      this.dtsStates = res[0];

      if (this.userID > 0) {
        this.globalclass.set_Value_From_Object_To_rForm(
          res[1].userObj,
          this.rForm
        );
        this.globalclass.set_Value_From_Object_To_rForm(
          res[1].attchmentObj,
          this.DocForm
        );
      }
      this.popupVisible = true;
      super.ToggleLoadingPanel(false);
    });
  }

  onBlure(e) {
    console.log(e, 'event');
  }

  InitForm() {
    this.rForm = this.fb.group({
      id: [0],
      firstName: [null, Validators.required],
      lastName: [null, Validators.required],
      middleName: [''],
      emailAddress: [null, Validators.required],
      phoneNo: [null, Validators.required],
      stateId: [null, Validators.required],
      cityId: [null, Validators.required],
      bloodGroupId: [null],
      genderId: [null, Validators.required],
      age: [0],
      password: [''],
      birthDate: [null, Validators.required],
      isActive: [true],
      address: [null, Validators.required],
      pinCode: [null, Validators.required],
      notes: [''],
      img: [null],
      byteImg: [null],
      joiningDate: [null, Validators.required],
      empCode: [''],
      roleId: [null, Validators.required],
      createdById: [this.userprofileser.UserId],
    });

    this.DocForm = this.fb.group({
      fileName: [''],
      fileData: [''],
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

  onSave = () => {
    if (super.isFormValid(this.rForm)) {
      super.ToggleLoadingPanel(true);
      this.isDataProcessing = true;
      var userData = {
        userObj: this.rForm.value,
        attchmentObj: this.DocForm.value,
      };
      this.UserSer.InsertUpdateUser(userData).subscribe(
        (res: any) => {
          if (res.success) {
            this.isDataProcessing = false;
            super.ToggleLoadingPanel(false);
            this.isDataSaved = true;
            this.popupVisible = false;
            CustomDialogHelper.notifySuccessMsg(res.message);
          }
        },
        (err) => {
          super.ToggleLoadingPanel(false);
          console.log(err);
        }
      );
    } else {
      CustomDialogHelper.notifyErrorMsg('Please Fill all Required Fields');
    }
  };

  onBtnCancelClick = () => {
    this.popupVisible = false;
    this.isChangesDiscarded = true;
  };

  onBtnSaveClick = () => {
    this.onSave();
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
