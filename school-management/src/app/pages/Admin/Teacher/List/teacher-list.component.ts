import { Component, ComponentFactoryResolver, ComponentRef, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { ListBase } from 'src/app/global/base-class/List-base';
import { TeacherService } from '../teacherService';
import { SubjectService } from '../../subject/service/subject.service';
import { GridListHelper } from 'src/app/global/helpers/GridListHelper';
import { NgxSpinnerService } from 'ngx-spinner';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { ButtonOptions, DropDownListOptions } from 'src/app/global/helpers/utility-classes';
import { TeacherDetailComponent } from '../Detail/teacher-detail.component';

@Component({
  selector: 'app-teacher-list',
  templateUrl: './teacher-list.component.html',
  styleUrls: ['./teacher-list.component.scss']
})
export class TeacherListComponent extends ListBase implements OnInit{
  public dtsStandList:any[]=[];
  public Teacher:any;
  public selectedStand:any = null;

  public editUserComponentRef: ComponentRef<TeacherDetailComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  constructor(private service:TeacherService,
    private Standard:SubjectService,
    public gridListHelper: GridListHelper,
    public spin: NgxSpinnerService,
    private componentFactoryResolver: ComponentFactoryResolver) {
    super(spin);
  }
  ngOnInit(): void {
    this.initPageData();
  }
  private initPageData = () => {
    this.dtsStandList.push({ text: "All", value: null })
    this.Standard.getStandard().subscribe((data:any) => {
      data.forEach(ele => {
        this.dtsStandList.push({ text: ele.name, value: ele.id })
      });
      console.log(this.dtsStandList,"stander")
    });
    this.TogglegridLoadingPanel(false);
    this.initData();
  }
  private initData() {
    this.ToggleLoadingPanel(true);

    this.getTeacher(() => {
      this.ToggleLoadingPanel(false);
    });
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

  private onDropValueChange = (args) => {
    if (args != null) {
      this.selectedStand = args.value;
    }
    this.getTeacher();
  };

  onBtnAddStudentClicked =()=>{
    super.ToggleLoadingPanel(true);
    this.isDataProcessing = true;
    this.showStudentDetail(null, null);
  }

  onBtnRefreshClick = () => {
    this.getTeacher();
  };

  getTeacher(callbackFn: any = null){

    this.service.getAllTeacher().subscribe(res => {
      this.Teacher = res;
      this.TogglegridLoadingPanel(false);
      this.ToggleLoadingPanel(false);
    })
  } 

  public onGrdUsersRowClick(e) {
    this.gridListHelper.onDoubleClick(e);
  }

  public showStudentDetail(entity, Username) {
    this.editUserComponentRef = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      TeacherDetailComponent
    );
     const detailInstance = this.editUserComponentRef.instance;
    if (entity == null) {
      detailInstance.popupTitle = 'New Student';
    } else {
      detailInstance.popupTitle = 'Student - ' + Username;
    }

    detailInstance.TeacherId = entity == null ? 0 : entity;
    detailInstance.InitEditors();

    detailInstance.popupHiddenEvent.subscribe((response) => {
      this.isDataProcessing = false;
      super.ToggleLoadingPanel(false);
      if (detailInstance.isDataSaved) {
        this.getTeacher();
      }
      ComponentHelper.removeComponent(
        this.componentContainer,
        this.editUserComponentRef
      );
   });
  }


  onBtnEditClick(data: any) {
    console.log(data);
    super.ToggleLoadingPanel(true);
    this.showStudentDetail(data.id, data.firstName);
  }


  onBtnDeleteClick(id: any) {
    CustomDialogHelper.confirm('Are you sure you want to delete ?')
      .show()
      .done((popupResult) => {
        if (popupResult) {
          this.TogglegridLoadingPanel(true);
          // this.userser.deleteUser(id).subscribe((res: any) => {
          //   if (res.success) {
          //     this.TogglegridLoadingPanel(false);
          //     CustomDialogHelper.notifySuccessMsg('User Deleted Successfully');
          //     this.InitEditor();
          //   }
          // });
        }
      });
  }
}
