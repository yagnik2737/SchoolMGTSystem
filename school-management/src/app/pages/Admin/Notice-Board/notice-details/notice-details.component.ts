import {
  Component,
  ComponentRef,
  HostListener,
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
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { PdfViewerComponent } from 'src/app/shared/pdf-viwer/pdf-viewer/pdf-viewer.component';
import { NoticeBoardService } from '../noticeboardService';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { GlobalClass } from 'src/app/global/helpers/globalClass';

@Component({
  selector: 'app-notice-details',
  templateUrl: './notice-details.component.html',
  styleUrls: ['./notice-details.component.scss'],
})
export class NoticeDetailsComponent extends DetailBase implements OnInit {
  rForm: FormGroup;
  public popupToolbarItems: any[];
  noticeId: number = 0;
  public pdfViewerComponentRef: ComponentRef<PdfViewerComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  constructor(
    public spinnerser: NgxSpinnerService,
    public service: NoticeBoardService,
    public fb: FormBuilder,
    public user: UserProfileService,
    public global: GlobalClass
  ) {
    super(spinnerser);
  }

  ngOnInit(): void {
    this.onLookupPopupInitialized();
    this.initPopupToolbarItems();
    this.popupVisible = true;
    this.rForm = this.fb.group({
      id: new FormControl(0),
      noticeTitle: new FormControl(null, Validators.required),
      notice: new FormControl(null, Validators.required),
      noticeDate: new FormControl(null, Validators.required),
      endDate: new FormControl(null, Validators.required),
      createdDate: new FormControl(new Date()),
      createdById: new FormControl(this.user.UserId),
      isActive: new FormControl(true),
    });
  }

  InitEditors() {
    if (this.noticeId > 0) {
      this.service.getSingleNotice(this.noticeId).subscribe((res) => {
        if (res != null) {
          this.global.set_Value_From_Object_To_rForm(res, this.rForm);
        }
      });
    }
    super.ToggleLoadingPanel(false);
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

  onSave() {
    if (this.rForm.valid) {
      this.service
        .InsertUpdateNotice(this.rForm.value)
        .subscribe((res: any) => {
          this.popupVisible = false;
          this.isDataSaved = true;
          CustomDialogHelper.notifySuccessMsg(res.message);
        });
    } else {
      CustomDialogHelper.notifyErrorMsg('Please Fill all Required Fields');
    }
  }

  onPopupHiding(e: any) {}
  @HostListener('window:resize', ['$event'])
  public onLookupPopupInitialized() {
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
