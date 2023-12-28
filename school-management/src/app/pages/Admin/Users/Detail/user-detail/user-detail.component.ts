import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.scss'],
})
export class UserDetailComponent extends DetailBase implements OnInit {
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
  public dtsStates: any = [];
  public dtsGender: any = [];
  public dtsCitys: any = [];

  userID: any;
  public popupToolbarItems: any[];

  constructor(public spinnerser: NgxSpinnerService, public fb: FormBuilder) {
    super(spinnerser);
  }

  ngOnInit(): void {}

  InitEditors() {
    this.initPopupToolbarItems();
    this.popupVisible = true;
    super.ToggleLoadingPanel(false);

    this.rForm = this.fb.group({
      id: [0],
      firstName: [null],
      lastName: [null],
      middleName: [null],
      emailAddress: [null],
      phoneNo: [null],
      stateId: [0],
      cityId: [0],
      bloodGroupId: [0],
      genderId: [0],
      age: [],
      password: [],
      birthDate: [],
      isActive: [true],
      address: [null],
      pinCode: [0],
      notes: [null],
      img: [null],
      byteImg: [null],
      joiningDate: [],
      empCode: [],
      roleId: [0],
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

  onBtnCancelClick = () => {
    this.popupVisible = false;
    this.isChangesDiscarded = true;
  };
  onBtnSaveClick = () => {
    console.log(this.rForm);
  };

  onChange(event: any) {
    if (event.target.files.length > 0) {
      var reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (_event) => {
        this.rForm.controls['byteImg'].setValue(reader.result);
        console.log(reader.result);
      };
    }
  }

  get imgUrl() {
    return this.rForm.controls['byteImg'].value;
  }

  public SetAgebybirthdate(event) {
    let timeDiff = Math.abs(Date.now() - event.value.getTime());
    let age = Math.floor(timeDiff / (1000 * 3600 * 24) / 365.25);
    this.rForm.controls['age'].setValue(age);
  }

  onUploadDocFileSelect(e: any) {}

  onViewLTDocumentClick() {}
}
