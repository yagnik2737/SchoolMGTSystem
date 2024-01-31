import {
  Component,
  ComponentFactoryResolver,
  ComponentRef,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { GridListHelper } from 'src/app/global/helpers/GridListHelper';
import { GlobalClass } from 'src/app/global/helpers/globalClass';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { EShedualService } from '../../services/eshedual.service';
import { forkJoin } from 'rxjs';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { PdfViewerComponent } from 'src/app/shared/pdf-viwer/pdf-viewer/pdf-viewer.component';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';

@Component({
  selector: 'app-eshedual-attech',
  templateUrl: './eshedual-attech.component.html',
  styleUrls: ['./eshedual-attech.component.scss'],
})
export class EshedualAttechComponent extends DetailBase implements OnInit {
  public pdfViewerComponentRef: ComponentRef<PdfViewerComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  popupToolbarItems: Array<any> = [];
  attechmentPDFNAme: string;
  rForm: FormGroup;
  ShedualId: number;
  dtsATtechments: Array<any> = [];
  dtsStandard: Array<any> = [];
  isFormSubmit: boolean = false;
  constructor(
    private componentFactoryResolver: ComponentFactoryResolver,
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
  }

  public InitEditors() {
    this.InitForm();
    this.popupVisible = true;
    this.InitData();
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
    this.save(false);
  };

  onBtnSaveAndNewClick = () => {
    this.isFormSubmit = true;
    this.save(true);
  };

  save(isSaveAndNew) {
    if (this.isAttechExist()) {
      if (super.isFormValid(this.rForm)) {
        this.service
          .InsertUpdateExamAttechments(this.rForm.value)
          .subscribe((res: any) => {
            if (res.success) {
              this.isFormSubmit = false;
              this.isDataSaved = true;
              CustomDialogHelper.notifySuccessMsg(res.message);
              if (isSaveAndNew) {
                this.isFormSubmit = false;
                this.isEditMode = false;
                setTimeout(() => {
                  this.InitEditors();
                }, 100);
              } else {
                this.popupVisible = false;
              }
            }
          });
      } else {
        if (this.rForm.controls['attechemetUrl'].invalid) {
          CustomDialogHelper.notifyErrorMsg(
            'Please Upload Time Table Attechments !!'
          );
        } else {
          CustomDialogHelper.notifyErrorMsg(
            'Please Fill all Required Fields !!'
          );
        }
      }
    }
  }

  isAttechExist(): boolean {
    if (this.isEditMode) {
      return true;
    } else {
      var data = this.dtsATtechments.filter(
        (e) => e.standardId == this.rForm.controls['standardId'].value
      );
      if (data.length >= 1) {
        CustomDialogHelper.notifyErrorMsg('Attechement Alreday Created !!');
        return false;
      } else {
        return true;
      }
    }
  }

  InitData() {
    var dataSource = [
      this.service.getStandard(),
      this.service.getAllAttechmentsBySchedualId(this.ShedualId),
    ];
    super.ToggleLoadingPanel(true);
    forkJoin(dataSource).subscribe((res: any) => {
      super.ToggleLoadingPanel(false);
      this.dtsATtechments = res[1];
      console.log(this.dtsATtechments);
      this.dtsStandard = res[0];
    });
    this.popupVisible = true;
  }

  // private setValidStandards() {
  //   this.dtsATtechments.forEach((ele: any) => {
  //     this.dtsStandard.forEach((std, idx) => {
  //       if (ele.standardId == std.id) {
  //         this.dtsStandard.splice(idx, 1);
  //       }
  //     });
  //   });
  // }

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

  onBtnEditClick(data: any) {
    this.isEditMode = true;
    this.globalclass.set_Value_From_Object_To_rForm(data, this.rForm);
  }

  onBtnDeleteClick(id: any) {
    CustomDialogHelper.confirm('Are you sure you want to delete ?')
      .show()
      .done((popupResult) => {
        if (popupResult) {
          this.service.DeleteEScedualAttechments(id).subscribe((res: any) => {
            if (res.success) {
              CustomDialogHelper.notifySuccessMsg(res.message);
              setTimeout(() => {
                this.InitData();
              }, 100);
            }
          });
        }
      });
  }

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

  onViewDOcument(data) {
    super.ToggleLoadingPanel(true);
    this.pdfViewerComponentRef = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      PdfViewerComponent
    );
    const detailInstance = this.pdfViewerComponentRef.instance;
    detailInstance.popupTitle =
      'Document View : ' + data.standard + ' Time-Table';
    detailInstance.pdfName = data.standard + '_Time-Table.pdf';
    detailInstance.pdfSrc = data.attechemetUrl;
  }
}
