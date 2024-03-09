import { Component, ComponentFactoryResolver, ComponentRef, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { StandardService } from '../../standard/service/standard.service';
import { EShedualService } from '../../Exam-Schedual/services/eshedual.service';
import { ResultService } from '../result.service';
import { SubjectService } from '../../subject/service/subject.service';
import { FormBuilder } from '@angular/forms';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { PdfViewerComponent } from 'src/app/shared/pdf-viwer/pdf-viewer/pdf-viewer.component';

@Component({
  selector: 'app-result-detail',
  templateUrl: './result-detail.component.html',
  styleUrls: ['./result-detail.component.scss']
})
export class ResultDetailComponent extends DetailBase implements OnInit{
  public popupToolbarItems: any[];
  
  constructor(
    private ngxspinner: NgxSpinnerService,
    private stdser: StandardService,
    private schedualser: EShedualService,
    private resservice: ResultService,
    private subservice: SubjectService,
    private fb: FormBuilder,
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    super(ngxspinner);
  } 
  
  ngOnInit(): void {
    this.initPopupToolbarItems();
    this.popupVisible =true;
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

      new ButtonOptions('', false, null, this.isDataProcessing),
      new ButtonOptions(
        'Next',
        true,
        this.onBtnSaveClick,
        this.isDataProcessing
      ),
      new ButtonOptions('', false, null, this.isDataProcessing)
    );
  }

  onBtnCancelClick = () => {
    this.popupVisible = false;
  };

  onBtnSaveClick = () => {}

}
