import { Component, OnInit, ViewChild } from '@angular/core';
import { exportDataGrid } from 'devextreme/excel_exporter';
import { Workbook } from 'exceljs';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import * as saveAs from 'file-saver';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { GallaryService } from '../Servics/gallary.service';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { GlobalClass } from 'src/app/global/helpers/globalClass';

import { DxFormComponent, DxValidatorComponent } from 'devextreme-angular';
import { GridListHelper } from 'src/app/global/helpers/GridListHelper';

@Component({
  selector: 'app-gallary-detail',
  templateUrl: './gallary-detail.component.html',
  styleUrls: ['./gallary-detail.component.scss'],
})
export class GallaryDetailComponent extends DetailBase implements OnInit {
  public popupToolbarItems: Array<any> = [];
  public isFormSubmit = false;
  @ViewChild('frmevent', { static: false }) frmevent: DxFormComponent;
  dtsGallary: Array<any> = [];
  rForm: FormGroup;
  constructor(
    private spin: NgxSpinnerService,
    private fb: FormBuilder,
    private userProfile: UserProfileService,
    private gallaryService: GallaryService,
    private globalclass: GlobalClass,
    private gridListHelper: GridListHelper
  ) {
    super(spin);
  }

  ngOnInit(): void {
    this.initPopupToolbarItems();
  }

  private InitForm() {
    this.rForm = this.fb.group({
      id: [0],
      title: [null, Validators.required],
      description: [null, Validators.required],
      date: [null, Validators.required],
      createdById: [this.userProfile.UserId],
      byteImg: [null, Validators.required],
      isActive: [true],
    });
  }

  private initPopupToolbarItems(): void {
    this.popupToolbarItems = super.getTrowserToolbarItems(
      new ButtonOptions('', false, null, this.isDataProcessing),
      new ButtonOptions(
        'Cancel',
        true,
        this.onBtnCancelClick,
        this.isDataProcessing
      ),
      new ButtonOptions('', false, null, this.isDataProcessing),
      new ButtonOptions('', true, this.onBtnSaveClick, this.isDataProcessing),
      new ButtonOptions(
        '',
        true,
        this.onBtnSaveAndNewClick,
        this.isDataProcessing
      ),
      new ButtonOptions('', false, null, this.isDataProcessing)
    );
  }

  get ImageURL() {
    return this.rForm.controls['byteImg'].value;
  }

  public InitEditors() {
    this.InitForm();
    this.popupVisible = true;
    this.InitData();
  }

  InitData() {
    super.TogglegridLoadingPanel(true);
    this.gallaryService.GetAllGallary().subscribe((res: any) => {
      this.dtsGallary = res;
      super.TogglegridLoadingPanel(false);
    });
  }

  onBtnSaveAndNewClick = () => {
    this.saveGallary(true);
  };

  onBtnSaveClick = () => {
    this.saveGallary(false);
  };

  onBtnCancelClick = () => {
    this.popupVisible = false;
  };

  @ViewChild('targetValidator', { static: false })
  validator: DxValidatorComponent;
  saveGallary(isSaveAndNew: boolean) {
    this.isFormSubmit = true;
    if (super.isFormValid(this.rForm)) {
      super.ToggleLoadingPanel(true);
      console.log(this.rForm.getRawValue());
      this.gallaryService
        .InsertUpdateGallary(this.rForm.getRawValue())
        .subscribe((res: any) => {
          if (res.success) {
            this.isDataSaved = true;
            super.ToggleLoadingPanel(false);
            CustomDialogHelper.notifySuccessMsg(res.message);
            if (isSaveAndNew) {
              this.isFormSubmit = false;
              this.InitEditors();
            } else {
              this.popupVisible = false;
            }
          }
        });
    } else {
      if (this.rForm.controls['byteImg'].invalid) {
        CustomDialogHelper.notifyErrorMsg('Please Select Required Image !!');
      } else {
        CustomDialogHelper.notifyErrorMsg('Please Fill all Required Fields !!');
      }
    }
  }

  onGrdUsersRowClick(e: any) {
    this.gridListHelper.onDoubleClick(e);
  }

  onExporting(e) {
    const workbook = new Workbook();
    const worksheet = workbook.addWorksheet('Employees');

    exportDataGrid({
      component: e.component,
      worksheet,
      autoFilterEnabled: true,
    }).then(() => {
      workbook.xlsx.writeBuffer().then((buffer) => {
        saveAs(
          new Blob([buffer], { type: 'application/octet-stream' }),
          'VisionGallary.xlsx'
        );
      });
    });
  }

  onBtnEditClick(data: any) {
    this.globalclass.set_Value_From_Object_To_rForm(data, this.rForm);
  }
  onBtnDeleteClick(id: any) {}

  onImageChange(event: any) {
    if (event.target.files.length > 0) {
      var reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (_event) => {
        this.rForm.controls['byteImg'].setValue(reader.result);
      };
    }
  }
}
