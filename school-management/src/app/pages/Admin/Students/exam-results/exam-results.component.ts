import {
  Component,
  ComponentFactoryResolver,
  ComponentRef,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { EShedualService } from '../../Exam-Schedual/services/eshedual.service';
import { UserProfileService } from 'src/app/global/services/user-profile.service';
import { PdfViewerComponent } from 'src/app/shared/pdf-viwer/pdf-viewer/pdf-viewer.component';
import { ComponentHelper } from 'src/app/global/helpers/component.helper';
import { CustomDialogHelper } from 'src/app/global/helpers/custom-dialog.helper';
import { ResultService } from '../../results/result.service';
import { ListBase } from 'src/app/global/base-class/List-base';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-exam-results',
  templateUrl: './exam-results.component.html',
  styleUrls: ['./exam-results.component.scss'],
})
export class ExamResultsComponent extends ListBase implements OnInit {
  public pdfViewerComponentRef: ComponentRef<PdfViewerComponent>;
  @ViewChild('componentContainer', { static: false, read: ViewContainerRef })
  componentContainer: ViewContainerRef;
  schedual: any = 0;
  type: any = 0;
  dtsdownload = [
    { id: 1, name: 'Time Table' },
    { id: 2, name: 'Result' },
  ];
  ngOnInit(): void {
    this.getScheduals();
  }
  dtsschedual: Array<any> = [];
  constructor(
    private componentFactoryResolver: ComponentFactoryResolver,
    public eschedualser: EShedualService,
    private userprofileser: UserProfileService,
    private resser: ResultService,
    private ngxspin: NgxSpinnerService
  ) {
    super(ngxspin);
  }

  getScheduals() {
    this.eschedualser
      .GetSchedualsByStandard(this.userprofileser.UserId)
      .subscribe((res: any) => {
        this.dtsschedual = res;
        console.log(res);
      });
  }

  onBtnprintClicked() {
    if (this.schedual == 0) {
      CustomDialogHelper.notifyErrorMsg('Please Select Exam Schedual !!');
    } else if (this.type == 0) {
      CustomDialogHelper.notifyErrorMsg('Please Select Document Type !!');
    } else if (this.schedual != 0 && this.type != 0) {
      if (this.type == 1) {
        var obj: any = this.dtsschedual.filter(
          (ele) => ele.schedualId == this.schedual
        );
        this.onViewLTDocumentClick(
          'TimeTable_' + obj[0].schedualName,
          obj[0].document
        );
      } else if (this.type == 2) {
        var obj: any = this.dtsschedual.filter(
          (ele) => ele.schedualId == this.schedual
        );
        super.ToggleLoadingPanel(true);

        this.resser
          .getResultPdf(
            obj[0].schedualId,
            this.userprofileser.UserId,
            obj[0].stdId
          )
          .subscribe(
            (res: any) => {
              if (res.success) {
                console.log(res,"res")
                super.ToggleLoadingPanel(false);
                this.onViewLTDocumentClick(
                  'Result_' + obj[0].schedualName,
                  res.document
                );
              } else {
                super.ToggleLoadingPanel(false);
                CustomDialogHelper.notifyErrorMsg(res?.message);
              }
            },
            (err) => {
              CustomDialogHelper.notifyErrorMsg(
                'Unknown Error Occur While Generate Result Please Call Administer !!'
              );
            }
          );
      }
    }
  }

  onViewLTDocumentClick(pdfname: any, PdfSrc: any) {
    this.pdfViewerComponentRef = ComponentHelper.addComponent(
      this.componentFactoryResolver,
      this.componentContainer,
      PdfViewerComponent
    );
    const detailInstance = this.pdfViewerComponentRef.instance;
    detailInstance.popupTitle = 'Document : ' + pdfname;
    detailInstance.pdfName = pdfname;
    detailInstance.pdfSrc = PdfSrc;
  }
}
