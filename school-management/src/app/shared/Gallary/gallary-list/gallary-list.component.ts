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
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { GallaryService } from '../Servics/gallary.service';
import { GallaryDetailComponent } from '../gallary-detail/gallary-detail.component';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';

@Component({
  selector: 'app-gallary-list',
  templateUrl: './gallary-list.component.html',
  styleUrls: ['./gallary-list.component.scss'],
})
export class GallaryListComponent extends ListBase implements OnInit {
  dtsGalleryList: Array<any> = [];
  gallaryDetailComponentRef: ComponentRef<GallaryDetailComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  constructor(
    public spin: NgxSpinnerService,
    public user: UserProfileService,
    private service: GallaryService,
    private componentFactoryResolver: ComponentFactoryResolver
  ) {
    super(spin);
  }
  ngOnInit(): void {
    this.InitData();
  }

  InitData() {
    this.service.GetAllGallary().subscribe((res: any) => {
      this.dtsGalleryList = res;
    });
  }

  onBtnGalleryDetailsClick() {
    this.gallaryDetailComponentRef = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      GallaryDetailComponent
    );
    const detailInstance = this.gallaryDetailComponentRef.instance;

    detailInstance.popupTitle = 'Gallary Details';

    detailInstance.InitEditors();
    detailInstance.popupHiddenEvent.subscribe((response) => {
      this.isDataProcessing = false;
      super.ToggleLoadingPanel(false);
      if (detailInstance.isDataSaved) {
        // this.InitEditor();
      }
      ComponentHelper.removeComponent(
        this.componentContainer,
        this.gallaryDetailComponentRef
      );
    });
  }
}
