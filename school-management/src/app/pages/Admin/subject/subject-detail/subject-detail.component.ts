import { Component, HostListener, OnInit } from '@angular/core';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';

@Component({
  selector: 'app-subject-detail',
  templateUrl: './subject-detail.component.html',
  styleUrls: ['./subject-detail.component.scss'],
})
export class SubjectDetailComponent extends DetailBase implements OnInit {
  ngOnInit(): void {
    this.initPopupToolbarItems();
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
      new ButtonOptions('', true, this.onBtnSaveClick, this.isDataProcessing),
      new ButtonOptions('', false, null, this.isDataProcessing),
      new ButtonOptions('', true, null, this.isDataProcessing)
    );
  }

  onBtnCancelClick = () => {};

  onBtnSaveClick = () => {};
  popupToolbarItems: Array<any> = [];
  onPopupHiding(e: any) {}
  @HostListener('window:resize', ['$event'])
  public onLookupPopupInitialized(e) {
    if (window.innerWidth > 767 && window.innerWidth < 991) {
      this.popupWidth = 500;
      this.popupHeight = 'auto';
    } else if (window.innerWidth > 991) {
      this.popupWidth = 800;
      this.popupHeight = 'auto';
    } else {
      this.popupWidth = window.innerWidth - 15;
      this.popupHeight = 'auto';
    }
  }
}
