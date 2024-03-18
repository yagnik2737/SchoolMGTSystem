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
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { HolidayService } from '../service/holiday.service';
import { HolidayDetailComponent } from '../holiday-detail/holiday-detail.component';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';

@Component({
  selector: 'app-holiday-list',
  templateUrl: './holiday-list.component.html',
  styleUrls: ['./holiday-list.component.scss'],
})
export class HolidayListComponent extends ListBase implements OnInit {
  dtsHoliday: Array<any> = [];
  public holidayDetailComponentRef: ComponentRef<HolidayDetailComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;

  constructor(
    private gridListHelper: GridListHelper,
    public spin: NgxSpinnerService,
    public holidayser: HolidayService,
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    super(spin);
  }

  ngOnInit(): void {
    this.InitEditor();
  }

  InitEditor() {
    this.TogglegridLoadingPanel(true);
    this.holidayser.GetAllHoliday().subscribe((res: any) => {
      this.dtsHoliday = res;
      this.TogglegridLoadingPanel(false);
    });
  }

  public onGrdUsersToolbarPreparing(e: any) {
    this.gridListHelper.getListGrdToolbarItems(
      false,
      e,
      new ButtonOptions('', true, this.onBtnRefreshClick),
      null,
      null
    );
  }

  public onGrdUsersRowClick(e) {
    this.gridListHelper.onDoubleClick(e);
  }

  onBtnDeleteClick(id: number) {
    CustomDialogHelper.confirm('Are you sure you want to delete ?')
      .show()
      .done((popupResult) => {
        if (popupResult) {
          this.TogglegridLoadingPanel(true);
          this.holidayser.deleteSingleHoliday(id).subscribe((res: any) => {
            if (res.success) {
              this.TogglegridLoadingPanel(false);
              CustomDialogHelper.notifySuccessMsg(res.message);
              this.InitEditor();
            }
          });
        }
      });
  }

  onBtnEditClick(data: any) {
    this.ShowHolidayDetailDetails(data);
  }
  onAddHoliday() {
    this.ShowHolidayDetailDetails(null);
  }

  onBtnRefreshClick = () => {
    this.InitEditor();
  };

  ShowHolidayDetailDetails(entity: any) {
    console.log(entity);
    this.holidayDetailComponentRef = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      HolidayDetailComponent
    );

    const detailInstance = this.holidayDetailComponentRef.instance;
    if (entity?.id > 0) {
      detailInstance.popupTitle = 'Edit Holiday -' + entity.holidayName;
      detailInstance.holidayID = entity.id;
    } else {
      detailInstance.popupTitle = 'Add Holiday';
    }

    detailInstance.initData();
    detailInstance.popupHiddenEvent.subscribe((response) => {
      this.isDataProcessing = false;
      if (detailInstance.isDataSaved) {
        this.InitEditor();
      }
      ComponentHelper.removeComponent(
        this.componentContainer,
        this.holidayDetailComponentRef
      );
    });
  }
}
