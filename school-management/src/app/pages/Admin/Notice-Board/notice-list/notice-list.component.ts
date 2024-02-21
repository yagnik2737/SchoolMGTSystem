import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ListBase } from 'src/app/global/base-class/List-base';
import { GridListHelper } from 'src/app/global/helpers/GridListHelper';
import { NoticeBoardService } from '../noticeboardService';

@Component({
  selector: 'app-notice-list',
  templateUrl: './notice-list.component.html',
  styleUrls: ['./notice-list.component.scss']
})
export class NoticeListComponent extends ListBase implements OnInit{
  public DtsNotice:any;
  AccordianTitle=[{
    name:"Notice Board"
  }]
  constructor(
    private gridListHelper: GridListHelper,
    public spin: NgxSpinnerService,
    public service: NoticeBoardService
  ) {
    super(spin);
  }

  ngOnInit(): void {
    this.service.getAllNotice().subscribe(res => {
      if(res != null){
        this.DtsNotice = res;
      }
    })
  }
  
  onAccordionClick(eve){
    console.log(eve)
  }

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
