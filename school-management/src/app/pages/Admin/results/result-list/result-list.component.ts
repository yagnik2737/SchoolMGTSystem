import {
  Component,
  ComponentFactoryResolver,
  ComponentRef,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ListBase } from 'src/app/global/base-class/List-base';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { ResultMarkConfigComponent } from '../result-mark-config/result-mark-config.component';
import { ResultService } from '../result.service';
import { GridListHelper } from 'src/app/global/helpers/GridListHelper';

@Component({
  selector: 'app-result-list',
  templateUrl: './result-list.component.html',
  styleUrls: ['./result-list.component.scss'],
})
export class ResultListComponent extends ListBase implements OnInit {
  dtsResults: Array<any> = [];
  public ResultMarksConfigComponent: ComponentRef<ResultMarkConfigComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;

  onAddResult() {
    this.showResultMarkDetail(null);
  }

  InitEditor() {
    this.resSer.getResultsForGrid().subscribe((res: any) => {
      console.log(res);
      this.dtsResults = res;
    });
  }

  constructor(
    private spin: NgxSpinnerService,
    private componentFactoryResolver: ComponentFactoryResolver,
    private resSer: ResultService,
    public gridListHelper: GridListHelper
  ) {
    super(spin);
  }

  ngOnInit(): void {
    this.InitEditor();
  }

  public showResultMarkDetail(data: any) {
    this.ResultMarksConfigComponent = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      ResultMarkConfigComponent
    );
    const detailInstance = this.ResultMarksConfigComponent.instance;

    detailInstance.popupTitle = 'Result Total Marks';
    if (data != null) {
      console.log(data);
      detailInstance.rForm.controls['schedualId'].setValue(data.schedualId);
      detailInstance.rForm.controls['stdId'].setValue(data.stdId);
      detailInstance.iscontrolDesable = true;
      detailInstance.getMarksValue();
    }
    detailInstance.InitEditors();

    detailInstance.popupHiddenEvent.subscribe((response) => {
      this.isDataProcessing = false;
      super.ToggleLoadingPanel(false);
      if (detailInstance.isDataSaved) {
        this.InitEditor();
      }
      ComponentHelper.removeComponent(
        this.componentContainer,
        this.ResultMarksConfigComponent
      );
    });
  }

  public onGrdUsersRowClick(e) {
    this.gridListHelper.onDoubleClick(e);
  }
  onBtnEditClick(data: any) {
    this.showResultMarkDetail(data);
  }
}
