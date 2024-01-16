import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { GridListHelper } from 'src/app/global/helpers/GridListHelper';
import { GlobalClass } from 'src/app/global/helpers/globalClass';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { EShedualService } from '../../services/eshedual.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-eshedual-attech',
  templateUrl: './eshedual-attech.component.html',
  styleUrls: ['./eshedual-attech.component.scss'],
})
export class EshedualAttechComponent extends DetailBase implements OnInit {
  popupToolbarItems: Array<any> = [];
  attechmentPDFNAme: string;
  rForm: FormGroup;
  ShedualId: number;
  dtsATtechments: Array<any> = [];
  dtsStandard: Array<any> = [];
  isFormSubmit: boolean = false;
  constructor(
    private spin: NgxSpinnerService,
    private fb: FormBuilder,
    private userProfile: UserProfileService,
    private globalclass: GlobalClass,
    public service: EShedualService,
    private gridListHelper: GridListHelper
  ) {
    super(spin);
  }

  ngOnInit(): void {
    this.initPopupToolbarItems();
    this.InitForm();
  }

  InitForm() {
    this.rForm = this.fb.group({
      id: [0],
      shedualId: [this.ShedualId],
      standardId: [null, Validators.required],
      attechemetUrl: [null, Validators.required],
      createdById: [this.userProfile.UserId],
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

  onBtnCancelClick = () => {
    this.popupVisible = false;
  };

  onBtnSaveClick = () => {
    this.isFormSubmit = true;
  };

  onBtnSaveAndNewClick = () => {
    this.isFormSubmit = true;
  };

  save() {}
  InitData() {
    var dataSource = [
      this.service.getStandard(),
      this.service.getAllAttechmentsBySchedualId(this.ShedualId),
    ];
    super.ToggleLoadingPanel(true);
    forkJoin(dataSource).subscribe((res: any) => {
      this.dtsStandard = res[0];
      this.dtsATtechments = res[1];
      super.ToggleLoadingPanel(false);
    });
    this.popupVisible = true;
  }

  onDocumentChange(event: any) {
    if (event.target.files.length > 0) {
      var reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (_event) => {
        this.rForm.controls['attechemetUrl'].setValue(reader.result);
      };
    }
  }

  get PdfNAME() {
    this.dtsStandard.forEach((ele) => {
      if (ele.id == this.rForm.controls['standardId'].value) {
        this.attechmentPDFNAme = ele.name + '_Time-Table.pdf';
      }
    });
    return this.attechmentPDFNAme;
  }

  OnremoveFile() {
    this.rForm.controls['attechemetUrl'].setValue(null);
  }

  getFileName() {}

  onBtnEditClick(data: any) {}
  onBtnDeleteClick(id: any) {}

  public onGrdUsersToolbarPreparing(e: any) {
    this.gridListHelper.getListGrdToolbarItems(
      true,
      e,
      null,
      null,
      null,
      this.popupTitle,
      null
    );
  }

  onGrdUsersRowClick(e: any) {
    this.gridListHelper.onDoubleClick(e);
  }
}
