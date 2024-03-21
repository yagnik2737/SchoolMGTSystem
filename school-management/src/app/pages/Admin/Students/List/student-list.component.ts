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
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    super(spin);
  }

  ngOnInit(): void {
    this.initPageData();
  }

  private initPageData = () => {
    this.dtsStandList.push({ text: 'All', value: null });
    this.Standard.getStandard().subscribe((data: any) => {
      data.forEach((ele) => {
        this.dtsStandList.push({ text: ele.name, value: ele.id });
      });
      console.log(this.dtsStandList, 'stander');
    });
    this.TogglegridLoadingPanel(false);
    this.initData();
  };

  private initData() {
    this.getStudent();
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

  public showStudentDetail(entity, Username) {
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

  onBtnEditClick(data: any) {
    super.ToggleLoadingPanel(true);
    this.showStudentDetail(data.id, data.firstName);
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
