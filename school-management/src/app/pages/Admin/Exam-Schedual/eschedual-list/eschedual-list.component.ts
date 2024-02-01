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
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';
import { ESchedualDetailComponent } from '../eschedual-detail/eschedual-detail.component';
import { EShedualService } from '../services/eshedual.service';
import { EshedualAttechComponent } from '../Action/eshedual-attech/eshedual-attech.component';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';

@Component({
  selector: 'app-eschedual-list',
  templateUrl: './eschedual-list.component.html',
  styleUrls: ['./eschedual-list.component.scss'],
})
export class ESchedualListComponent extends ListBase implements OnInit {
  dtsExamSchedual: Array<any> = [];
  public ExamSchedualComponentRef: ComponentRef<ESchedualDetailComponent>;
  public ExamSchedualAttechmentsComponentRef: ComponentRef<EshedualAttechComponent>;

  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;

  constructor(
    public spin: NgxSpinnerService,
    private gridListHelper: GridListHelper,
    private componentFactoryResolver: ComponentFactoryResolver,
    private ser: EShedualService
  ) {
    super(spin);
  }

  ngOnInit(): void {
    this.getAllSchedualData();
  }

  getAllSchedualData() {
    super.TogglegridLoadingPanel(true);
    this.ser.getAllScheduals().subscribe((res: any) => {
      this.dtsExamSchedual = res;
      super.TogglegridLoadingPanel(false);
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

  onAddExamSchedual() {
    this.ShowExamShedualDetail(null);
  }

  public onGrdUsersRowClick(e) {
    this.gridListHelper.onDoubleClick(e);
  }

  onBtnEditClick(data: any) {
    this.ShowExamShedualDetail(data);
  }

  ShowExamShedualDetail(entity: any) {
    this.ExamSchedualComponentRef = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      ESchedualDetailComponent
    );
    const detailInstance = this.ExamSchedualComponentRef.instance;
    if (entity?.id > 0) {
      detailInstance.popupTitle = 'Schedual -' + entity.name;
      detailInstance.schedualID = entity.id;
    } else {
      detailInstance.popupTitle = 'Add Schedual';
    }

    detailInstance.initData();

    detailInstance.popupHiddenEvent.subscribe((response) => {
      this.isDataProcessing = false;
      if (detailInstance.isDataSaved) {
        this.getAllSchedualData();
      }
      ComponentHelper.removeComponent(
        this.componentContainer,
        this.ExamSchedualComponentRef
      );
    });
  }

  onBtnAddAttechemntClick(data: any) {
    this.ExamSchedualAttechmentsComponentRef = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      EshedualAttechComponent
    );
    const detailInstance = this.ExamSchedualAttechmentsComponentRef.instance;
    detailInstance.popupTitle = data.name + ' Attechments';
    detailInstance.ShedualId = data.id;
    detailInstance.InitEditors();

    detailInstance.popupHiddenEvent.subscribe((response) => {
      this.isDataProcessing = false;
      if (detailInstance.isDataSaved) {
        this.getAllSchedualData();
      }
      ComponentHelper.removeComponent(
        this.componentContainer,
        this.ExamSchedualAttechmentsComponentRef
      );
    });
  }

  onBtnDeleteClick(id: any) {
    CustomDialogHelper.confirm(
      '<span style="display: flex;justify-content: center;align-items: center; flex-direction: column;">Are you sure you want to Delete ? All Attechments Will Be Delete !! <b class="mt-2"> Data will not be recovered </b> <img class="mt-2" src="../../../../../assets/images/delete.gif" height="130px" alt=""> </span>'
    )
      .show()
      .done((popupResult) => {
        if (popupResult) {
          this.ser.DeleteExamSchedual(id).subscribe((res: any) => {
            if (res.success) {
              CustomDialogHelper.notifySuccessMsg(res.message);
              this.getAllSchedualData();
            }
          });
        }
      });
  }

  onBtnRefreshClick = () => {
    this.getAllSchedualData();
  };
}
