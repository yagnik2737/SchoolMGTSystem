import {
  Component,
  ComponentFactoryResolver,
  ComponentRef,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { GridListHelper } from 'src/app/global/helpers/GridListHelper';
import {
  ButtonOptions,
  DropDownListOptions,
} from 'src/app/global/helpers/utility-classes';
import { UserService } from '../Services/user.service';
import { ListBase } from 'src/app/global/base-class/List-base';
import { NgxSpinnerService } from 'ngx-spinner';
import { UserDetailComponent } from '../Detail/user-detail.component';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { forkJoin } from 'rxjs';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { Workbook } from 'exceljs';
import { exportDataGrid } from 'devextreme/excel_exporter';
import * as saveAs from 'file-saver';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
})
export class UserListComponent extends ListBase implements OnInit {
  users: Array<any> = [];

  userSummary: any = {
    allUser: 0,
    clerkCount: 0,
    adminUser: 0,
  };
  public editUserComponentRef: ComponentRef<UserDetailComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;

  public dtsUserDrop: any = [
    {
      text: 'Super Admin',
      value: 1,
    },
    {
      text: 'Administrator',
      value: 2,
    },
    {
      text: 'All',
      value: 0,
    },
  ];
  ngOnInit(): void {
    this.InitEditor();
  }

  constructor(
    private userser: UserService,
    public gridListHelper: GridListHelper,
    public spinnerservice: NgxSpinnerService,
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    super(spinnerservice);
  }

  onBtnAddUserClicked() {
    super.ToggleLoadingPanel(true);
    this.isDataProcessing = true;
    this.showUserDetail(null, null);
  }

  InitEditor() {
    super.TogglegridLoadingPanel(true);
    const dataSource = [
      this.userser.getAllUsers(this.selectedState),
      this.userser.getAllUserSummary(),
    ];
    forkJoin(dataSource).subscribe((res: any) => {
      super.TogglegridLoadingPanel(false);
      this.users = res[0];
      this.userSummary = res[1];
      console.log(res);
    });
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

  public showUserDetail(entity, Username) {
    this.editUserComponentRef = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      UserDetailComponent
    );
    const detailInstance = this.editUserComponentRef.instance;
    if (entity == null) {
      detailInstance.popupTitle = 'New Admin';
    } else {
      detailInstance.popupTitle = 'Admin - ' + Username;
    }

    detailInstance.userID = entity == null ? 0 : entity;
    detailInstance.InitEditors();

    detailInstance.popupHiddenEvent.subscribe((response) => {
      this.isDataProcessing = false;
      super.ToggleLoadingPanel(false);
      if (detailInstance.isDataSaved) {
        this.InitEditor();
      }
      ComponentHelper.removeComponent(
        this.componentContainer,
        this.editUserComponentRef
      );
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
        this.dtsUserDrop,
        'value',
        'text',
        this.selectedState,
        this.onDropValueChange,
        this.ondropInit,
        true
      )
    );
  }

  private onDropValueChange = (args) => {
    if (args != null) {
      this.selectedState = args.value;
    }
    this.InitEditor();
  };

  onBtnRefreshClick = () => {
    this.InitEditor();
  };

  onBtnEditClick(data: any) {
    super.ToggleLoadingPanel(true);
    this.showUserDetail(data.id, data.userName);
  }

  onBtnDeleteClick(id: any) {
    CustomDialogHelper.confirm('Are you sure you want to delete ?')
      .show()
      .done((popupResult) => {
        if (popupResult) {
          this.TogglegridLoadingPanel(true);
          this.userser.deleteUser(id).subscribe((res: any) => {
            if (res.success) {
              this.TogglegridLoadingPanel(false);
              CustomDialogHelper.notifySuccessMsg('User Deleted Successfully');
              this.InitEditor();
            }
          });
        }
      });
  }

  public onGrdUsersRowClick(e) {
    this.gridListHelper.onDoubleClick(e);
  }
}
