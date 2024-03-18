import {
  Component,
  ComponentFactoryResolver,
  ComponentRef,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { FeesService } from '../Service/fees.service';
import { ListBase } from 'src/app/global/base-class/List-base';
import { NgxSpinnerService } from 'ngx-spinner';
import { FeePayAdminDetailComponent } from '../fee-pay-admin-detail/fee-pay-admin-detail.component';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';

@Component({
  selector: 'app-fees-payment-admin',
  templateUrl: './fees-payment-admin.component.html',
  styleUrls: ['./fees-payment-admin.component.scss'],
})
export class FeesPaymentAdminComponent extends ListBase implements OnInit {
  dtsFees: Array<any>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  public FeepayADminDetailComREf: ComponentRef<FeePayAdminDetailComponent>;
  ngOnInit(): void {
    this.InitData();
  }

  constructor(
    private spin: NgxSpinnerService,
    private feesser: FeesService,
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    super(spin);
  }

  InitData() {
    super.TogglegridLoadingPanel(true);
    this.feesser.GetAllFeesPayment().subscribe((res: any) => {
      console.log(res);
      super.TogglegridLoadingPanel(false);
      this.dtsFees = res;
    });
  }

  onFeesReciptbtnClick(id: any) {
    super.ToggleLoadingPanel(true);
    this.feesser.GetReciptById(id).subscribe((res: any) => {
      super.ToggleLoadingPanel(false);
      console.log(res);
      var tab = window.open('') as Window;
      tab.document.open();
      tab.document.write(res.html);
      tab.document.close();
    });
  }

  OpenFeesAmountDetailPop(data: any) {
    this.FeepayADminDetailComREf = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      FeePayAdminDetailComponent
    );
    const detailInstance = this.FeepayADminDetailComREf.instance;
    detailInstance.feesamount = data.amount;
    detailInstance.Duration = data.month;
    console.log(data);
    detailInstance.studentId = data.studId;
    detailInstance.popupTitle = 'Fees Payment : ' + data.studentName;
    detailInstance.InitEditor();

    detailInstance.popupHiddenEvent.subscribe((response) => {
      this.isDataProcessing = false;
      super.ToggleLoadingPanel(false);
      if (detailInstance.isDataSaved) {
        this.InitData();
      }
      ComponentHelper.removeComponent(
        this.componentContainer,
        this.FeepayADminDetailComREf
      );
    });
  }
}
