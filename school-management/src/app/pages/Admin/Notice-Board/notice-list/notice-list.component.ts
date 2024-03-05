import { Component, ComponentFactoryResolver, ComponentRef, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ListBase } from 'src/app/global/base-class/List-base';
import { GridListHelper } from 'src/app/global/helpers/GridListHelper';
import { NoticeBoardService } from '../noticeboardService';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { NoticeDetailsComponent } from '../notice-details/notice-details.component';

@Component({
  selector: 'app-notice-list',
  templateUrl: './notice-list.component.html',
  styleUrls: ['./notice-list.component.scss']
})
export class NoticeListComponent extends ListBase implements OnInit{
  items = [
    "name", 
    { itemType: "empty" }, 
    "email", 
    {
        itemType: "button",
        alignment: "left",
        buttonOptions: {
            text: "Send an Email",
            onClick: function () {
                // ...
            }
        }
    }
]
  public DtsNotice:any;
  AccordianTitle=[{
    name:"Notice Board"
  }];
  public editUserComponentRef: ComponentRef<NoticeDetailsComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  constructor(
    private gridListHelper: GridListHelper,
    public spin: NgxSpinnerService,
    public service: NoticeBoardService,
    private componentFactoryResolvers: ComponentFactoryResolver
  ) {
    super(spin);
  }

  ngOnInit(): void {
    this.getAllNotice();
  }
  
  getAllNotice(){
    this.service.getAllNotice().subscribe(res => {
      if(res != null){
        this.DtsNotice = res;
      }
    })
  }
  onAccordionClick(eve){
    super.ToggleLoadingPanel(true);
    this.showStudentDetail(eve.id, eve.noticeTitle);
  }

  onAddNotice(){
    // super.ToggleLoadingPanel(true);
    this.isDataProcessing = true;
    this.showStudentDetail(null, null);
  }

  public showStudentDetail(entity, Username) {
    this.editUserComponentRef = ComponentHelper.addComponent(
      this.componentFactoryResolvers,
      this.componentContainer,
      NoticeDetailsComponent
    );
    const detailInstance = this.editUserComponentRef.instance;
    if (entity == null) {
      detailInstance.popupTitle = 'New Notice';
    } else {
      detailInstance.popupTitle = Username;
    }

    detailInstance.noticeId = (entity == null ? 0 : entity);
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

  onBtnRefreshClick = () => {
    this.getAllNotice();
  };

  // public GetIconClassByActionType(type: string): string {
  //   var className: string = ""
  //   if (type == ActionType.Create) {
  //     className = "fa fa-plus"
  //   } else if (type == ActionType.Update) {
  //     className = "fas fa-pencil-alt"
  //   } else if (type == ActionType.Archived) {
  //     className = "fas fa-archive"
  //   } else if (type == ActionType.Delete) {
  //     className = "fas fa-trash-alt"
  //   } else if (type == ActionType.Publish) {
  //     className = "fas fa-cloud-upload-alt"
  //   } else if (type == ActionType.StatusUpdate) {
  //     className = "fas fa-redo-alt"
  //   } else if (type == ActionType.Complete) {
  //     className = "fas fa-check"
  //   } else if (type == ActionType.SentEmail) {
  //     className = "far fa-envelope fs-5"
  //   } else if (type == ActionType.SentTextMessage) {
  //     className = "fas fa-sms fs-4"
  //   } else if (type == ActionType.Lock) {
  //     className = "fas fa-lock fs-5"
  //   } else if (type == ActionType.Unlock) {
  //     className = "fas fa-unlock fs-5"
  //   }
  //   return className
  // }

  
}
