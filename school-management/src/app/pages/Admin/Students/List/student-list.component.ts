import {
  Component,
  ComponentFactoryResolver,
  ComponentRef,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { StudentService } from '../studentService';
import { SubjectService } from '../../subject/service/subject.service';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { NgxSpinnerService } from 'ngx-spinner';
import { ListBase } from 'src/app/global/base-class/List-base';
import { GridListHelper } from 'src/app/global/helpers/GridListHelper';
import {
  ButtonOptions,
  DropDownListOptions,
} from 'src/app/global/helpers/utility-classes';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { StudentDetailComponent } from '../Detail/student-detail.component';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { TeacherService } from '../../Teacher/teacherService';
import { GlobalClass } from 'src/app/global/helpers/globalClass';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss'],
})
export class StudentListComponent extends ListBase implements OnInit {
  public dtsStandList: any[] = [];
  public Students: any;
  public selectedStand: any = null;

  public editUserComponentRef: ComponentRef<StudentDetailComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  constructor(
    private service: StudentService,
    private Standard: SubjectService,
    public gridListHelper: GridListHelper,
    public spin: NgxSpinnerService,
    public userpro: UserProfileService,
    public teacherser: TeacherService,
    public global: GlobalClass,
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    super(spin);
  }

  ngOnInit(): void {
    this.initPageData();
  }

  private initPageData = () => {
    if (this.userpro.RoleId != '4') {
      this.dtsStandList.push({ text: 'All', value: null });
      this.Standard.getStandard().subscribe((data: any) => {
        data.forEach((ele) => {
          this.dtsStandList.push({ text: ele.name, value: ele.id });
        });
      });
    } else {
      this.teacherser
        .getTeacherById(this.userpro.UserId)
        .subscribe((res: any) => {
          this.Standard.getStandard().subscribe((data: any) => {
            data.forEach((ele) => {
              if (
                this.GetNumArrayFromCSV(res.teacherObj['standardId']).includes(
                  ele.id
                )
              )
                this.dtsStandList.push({ text: ele.name, value: ele.id });
            });
            this.selectedStand = this.dtsStandList[0].value;
            this.onDropValueChange({ value: this.dtsStandList[0].value });
          });
        });
    }
    // this.selectedStand = this.dtsStandList[0].value;
    this.TogglegridLoadingPanel(false);
    this.initData();
  };

  GetNumArrayFromCSV(csvText: string): Array<any> {
    var result: Array<any> = [];
    if (csvText != null && csvText != '') {
      csvText.split(',').forEach((ele) => {
        result.push(Number.parseInt(ele));
      });
    }
    return result;
  }

  private initData() {
    if (this.userpro.RoleId != '4') {
      this.getStudent();
    }
  }

  public onGrdUsersToolbarPreparing(e: any) {
    this.gridListHelper.getListGrdToolbarItems(
      false,
      e,
      new ButtonOptions('', true, this.onBtnRefreshClick),
      null,
      new DropDownListOptions(
        180,
        this.dtsStandList,
        'value',
        'text',
        this.selectedStand,
        this.onDropValueChange,
        this.ondropInit,
        true
      )
    );
  }

  onGrdCellPrepared(e: any) {
    if (e.rowType === 'data') {
      if (e.data?.isActive) {
        e.cellElement.style.color = '#00354d;';
      } else {
        e.cellElement.style.color = 'red';
      }
    }
  }

  // onEditorPreparing(e: any) {
  //   if (e.dataField == 'phoneNo') {
  //     e.editorName = 'dxTextBox';
  //     e.editorOptions.mask = '+91 (000) 000-0000';
  //   }
  // }

  CustomizePhoneNp(value: any) {
    var firstINd = String(value.valueText).slice(0, 1);
    var last = String(value.valueText).slice(
      1,
      String(value.valueText).length - 1
    );

    return `+${firstINd}1 ${last}`;
  }

  getLinkValue(data) {
    return `tel:${data}`;
  }

  private onDropValueChange = (args) => {
    if (args != null) {
      this.selectedStand = args.value;
    }
    this.getStudent();
  };

  onBtnAddStudentClicked = () => {
    super.ToggleLoadingPanel(true);
    this.isDataProcessing = true;
    this.showStudentDetail(null, null);
  };

  onBtnRefreshClick = () => {
    this.getStudent();
  };

  getStudent() {
    this.TogglegridLoadingPanel(true);
    let selectedStandID = this.selectedStand;
    this.service.getAllStudent(selectedStandID).subscribe((res) => {
      this.Students = res;
      this.TogglegridLoadingPanel(false);
    });
  }

  public onGrdUsersRowClick(e) {
    this.gridListHelper.onDoubleClick(e);
  }

  public showStudentDetail(entity, Username, IsviewOnly = false) {
    this.editUserComponentRef = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      StudentDetailComponent
    );
    const detailInstance = this.editUserComponentRef.instance;
    if (entity == null) {
      detailInstance.popupTitle = 'New Student';
    } else {
      detailInstance.popupTitle = 'Student - ' + Username;
    }

    if (IsviewOnly) {
      detailInstance.IsViewOnly = true;
    }

    detailInstance.StudentId = entity == null ? 0 : entity;
    detailInstance.InitEditors();

    detailInstance.popupHiddenEvent.subscribe((response) => {
      this.isDataProcessing = false;
      super.ToggleLoadingPanel(false);
      if (detailInstance.isDataSaved) {
        this.onBtnRefreshClick();
      }
      ComponentHelper.removeComponent(
        this.componentContainer,
        this.editUserComponentRef
      );
    });
  }

  onBtnEditClick(data: any, IsVIewOnly = false) {
    super.ToggleLoadingPanel(true);
    this.showStudentDetail(data.id, data.firstName, IsVIewOnly);
  }

  onBtnDeleteClick(id: any) {
    CustomDialogHelper.confirm('Are you sure you want to delete ?')
      .show()
      .done((popupResult) => {
        if (popupResult) {
          this.TogglegridLoadingPanel(true);
          this.service.deletestudent(id).subscribe((res: any) => {
            if (res.success) {
              this.TogglegridLoadingPanel(false);
              CustomDialogHelper.notifySuccessMsg(res.message);
              this.getStudent();
            }
          });
        }
      });
  }
}
