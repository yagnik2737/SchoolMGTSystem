import {
  Component,
  ComponentFactoryResolver,
  ComponentRef,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ListBase } from 'src/app/global/base-class/List-base';
import { GridListHelper } from 'src/app/global/helpers/GridListHelper';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { SubjectDetailComponent } from '../subject-detail/subject-detail.component';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { SubjectService } from '../service/subject.service';

@Component({
  selector: 'app-subject-list',
  templateUrl: './subject-list.component.html',
  styleUrls: ['./subject-list.component.scss'],
})
export class SubjectListComponent extends ListBase {
  public editSubjectComponentRef: ComponentRef<SubjectDetailComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;

  constructor(
    private spin: NgxSpinnerService,
    public gridListHelper: GridListHelper,
    public Service: SubjectService,

    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    super(spin);
    this.getAllSubject();
  }

  public onGrdUsersToolbarPreparing(e: any) {
    this.gridListHelper.getListGrdToolbarItems(
      false,
      e,
      new ButtonOptions('', true, this.onBtnRefreshClick),
      new ButtonOptions('', false, null),
      null
    );
  }

  public onGrdUsersRowClick(e) {
    this.gridListHelper.onDoubleClick(e);
  }

  onBtnRefreshClick = () => {
    this.TogglegridLoadingPanel(true);
    this. getAllSubject();
  };
  datasource: Array<any> = [];
  onBtnAddSubjectClicked() {
    this.ShowUserDetails(null);
  }

  ShowUserDetails(entity: any) {
    this.editSubjectComponentRef = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      SubjectDetailComponent
    );
    const detailInstance = this.editSubjectComponentRef.instance;
    if (entity?.id > 0) {
      detailInstance.popupTitle = 'Edit Subject -' + entity.name;
      detailInstance.subjectId = entity.id;
    } else {
      detailInstance.popupTitle = 'Add Subject';
    }

    detailInstance.initData();

    detailInstance.popupHiddenEvent.subscribe((response) => {
      this.isDataProcessing = false;
      if (detailInstance.isDataSaved) {
        // this.initData();
        this.getAllSubject();

      }
      ComponentHelper.removeComponent(
        this.componentContainer,
        this.editSubjectComponentRef
      );
    });
  }

  getAllSubject() {
    this.Service.getAllSubject().subscribe((res:any) => {
      this.datasource = res;
      this.TogglegridLoadingPanel(false);
    })
  }

  onBtnEditClick(data: any) {
    this.ShowUserDetails(data);
  }
  onBtnDeleteClick(id: any) {}
}
