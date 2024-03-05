import {
  Component,
  ComponentFactoryResolver,
  ComponentRef,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ListBase } from 'src/app/global/base-class/List-base';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { ResultMarkConfigComponent } from '../result-mark-config/result-mark-config.component';

@Component({
  selector: 'app-result-list',
  templateUrl: './result-list.component.html',
  styleUrls: ['./result-list.component.scss'],
})
export class ResultListComponent extends ListBase {
  public ResultMarksConfigComponent: ComponentRef<ResultMarkConfigComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;

  onAddResult() {
    this.showUserDetail();
  }

  InitEditor() {}

  constructor(
    private spin: NgxSpinnerService,
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    super(spin);
  }

  public showUserDetail() {
    this.ResultMarksConfigComponent = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      ResultMarkConfigComponent
    );
    const detailInstance = this.ResultMarksConfigComponent.instance;

    detailInstance.popupTitle = 'Result Total Marks';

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
}
