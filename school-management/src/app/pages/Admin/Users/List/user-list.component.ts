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
import { NgxSpinner, NgxSpinnerService } from 'ngx-spinner';
import { UserDetailComponent } from '../Detail/user-detail/user-detail.component';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
})
export class UserListComponent extends ListBase implements OnInit {
  users: Array<any> = [];
  selectedState: number = 0;
  public editUserComponentRef: ComponentRef<UserDetailComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;

  public dtsUserDrop: any = [
    {
      text: 'Administrator',
      value: 1,
    },
    {
      text: 'Clerk',
      value: 2,
    },
    {
      text: 'All',
      value: 0,
    },
  ];
  ngOnInit(): void {
    this.getAllUsers();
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
    this.showUserDetail(null);
  }

  public showUserDetail(entity) {
    this.editUserComponentRef = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      UserDetailComponent
    );
    const detailInstance = this.editUserComponentRef.instance;
    if (entity == null) {
      detailInstance.popupTitle = 'New Admin';
    } else {
      detailInstance.popupTitle = 'Admin - ' + entity.firstName;
    }

    detailInstance.userID = entity == null ? 0 : entity.id;
    detailInstance.InitEditors();

    detailInstance.popupHiddenEvent.subscribe((response) => {
      this.isDataProcessing = false;
      super.ToggleLoadingPanel(false);
      if (detailInstance.isDataSaved) {
        // this.initData();
      }
      ComponentHelper.removeComponent(
        this.componentContainer,
        this.editUserComponentRef
      );
    });
  }

  getAllUsers() {
    this.userser.getAllUsers().subscribe((res: any) => {
      this.users = res;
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
        this.onDdlArchiveValueChange,
        null,
        true
      )
    );
  }

  private onDdlArchiveValueChange = (args) => {
    this.selectedState = args.value;
    // this.GetUser(() => {
    //   super.toggleLoadingPanel(false);
    // });
  };

  onBtnRefreshClick = () => {
    this.getAllUsers();
  };

  onBtnMainActionClick(data: any) {}

  onBtnMoreActionsClick(x: any, data: any) {}
}
