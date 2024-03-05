import { Component, OnInit } from '@angular/core';
import { DetailBase } from 'src/app/global/base-class/Detail-base';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';

@Component({
  selector: 'app-result-mark-config',
  templateUrl: './result-mark-config.component.html',
  styleUrls: ['./result-mark-config.component.scss'],
})
export class ResultMarkConfigComponent extends DetailBase implements OnInit {
  ngOnInit(): void {
    this.initPopupToolbarItems();
  }

  InitEditors() {
    this.popupVisible = true;
  }
  public popupToolbarItems: any[];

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

  onBtnSaveClick = () => {};
}
