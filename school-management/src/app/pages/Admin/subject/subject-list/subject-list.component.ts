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
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    super(spin);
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

  onBtnRefreshClick = () => {};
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
      detailInstance.popupTitle = 'Edit Subject -' + entity.Name;
    } else {
      detailInstance.popupTitle = 'Add Subject';
    }

    detailInstance.initData();

    detailInstance.popupHiddenEvent.subscribe((response) => {
      this.isDataProcessing = false;
      if (detailInstance.isDataSaved) {
        // this.initData();
      }
      ComponentHelper.removeComponent(
        this.componentContainer,
        this.editSubjectComponentRef
      );
    });
  }

  onBtnEditClick(data: any) {}
  onBtnDeleteClick(id: any) {}
}
