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
import { GridListHelper } from 'src/app/global/helpers/GridListHelper';
import { FeesService } from '../Service/fees.service';
import { FeeAmountDetailComponent } from '../fee-amount-detail/fee-amount-detail.component';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';

@Component({
  selector: 'app-fees-amount-list',
  templateUrl: './fees-amount-list.component.html',
  styleUrls: ['./fees-amount-list.component.scss'],
})
export class FeesAmountListComponent extends ListBase implements OnInit {
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  public FeeAmoutDetailComREf: ComponentRef<FeeAmountDetailComponent>;

  dtsFeesAmount: Array<any> = [];

  ngOnInit(): void {
    this.InitData();
  }

  constructor(
    public gridListHelper: GridListHelper,
    public spinnerservice: NgxSpinnerService,
    private componentFactoryResolver: ComponentFactoryResolver,
    private feesser: FeesService
  ) {
    super(spinnerservice);
  }

  InitData() {
    super.TogglegridLoadingPanel(true);
    this.feesser.GetAllFeesAmount().subscribe((res: any) => {
      super.TogglegridLoadingPanel(false);
      this.dtsFeesAmount = res;
    });
  }

  onbtnAddFeesClick() {
    this.OpenFeesAmountDetailPop(null);
  }

  OpenFeesAmountDetailPop(entity: any) {
    this.FeeAmoutDetailComREf = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      FeeAmountDetailComponent
    );
    const detailInstance = this.FeeAmoutDetailComREf.instance;
    if (entity == null) {
      detailInstance.popupTitle = 'New Fees Amount';
    } else {
      detailInstance.popupTitle = 'Fees Amount';
      detailInstance.isEditMode = true;
    }
    detailInstance.dtsAMountList = this.dtsFeesAmount;
    detailInstance.AmountId = entity == null ? 0 : entity;
    detailInstance.InitEditors();

    detailInstance.popupHiddenEvent.subscribe((response) => {
      this.isDataProcessing = false;
      super.ToggleLoadingPanel(false);
      if (detailInstance.isDataSaved) {
        this.InitData();
      }
      ComponentHelper.removeComponent(
        this.componentContainer,
        this.FeeAmoutDetailComREf
      );
    });
  }

  onBtnDeleteClick(id: any) {}

  onBtnEditClick(data: any) {
    this.OpenFeesAmountDetailPop(data.id);
  }
  public onGrdUsersRowClick(e) {
    this.gridListHelper.onDoubleClick(e);
  }
}
