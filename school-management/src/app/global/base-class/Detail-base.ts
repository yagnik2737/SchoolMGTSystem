import { Component, EventEmitter, Output } from '@angular/core';
import { ButtonOptions } from '../helpers/utility-classes';
import * as $ from 'jquery';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  template: '',
})
export abstract class DetailBase {
  constructor(public spinner: NgxSpinnerService) {}

  public dtsStudBloodGp: any = [
    { id: 1, name: 'A+' },
    { id: 2, name: 'A-' },
    { id: 3, name: 'B+' },
    { id: 4, name: 'B-' },
    { id: 5, name: 'O+' },
    { id: 6, name: 'AB+' },
    { id: 7, name: 'AB-' },
  ];

  ToggleLoadingPanel(Position: boolean) {
    if (Position) {
      this.spinner.show();
    } else {
      this.spinner.hide();
    }
  }
  @Output() popupHiddenEvent = new EventEmitter<any>();
  public isEditMode = false;
  public cnmActionsVisible = false;
  public popupTitle;
  public isDataSaved = false;
  public popupVisible = false;
  public minWidth = 515;
  public minHeight = 253;
  protected isChangesDiscarded = false;
  public isDataProcessing = false;
  public showAnimation = {
    type: 'slideIn',
    direction: 'top',
  };

  public hideAnimation = {
    type: 'slideOut',
    direction: 'top',
  };

  protected getTrowserToolbarItems(
    btnActionsOptions: ButtonOptions,
    btnCancelOptions: ButtonOptions,
    btnRefreshOptions: ButtonOptions,
    btnSaveOptions: ButtonOptions,
    btnSaveAndNewOptions: ButtonOptions,
    btnSaveAndDoneOptions: ButtonOptions
  ) {
    const items: any[] = [
      {
        toolbar: 'top',
        location: 'after',
        widget: 'dxButton',
        visible: btnActionsOptions.visible,
        disabled: btnActionsOptions.disabled,
        options: {
          type: 'default',
          icon: 'fa fa-caret-down',
          text: 'Actions',
          rtlEnabled: true,
          elementAttr: { id: 'btnActions bg-primary' },
          onClick:
            btnActionsOptions.onClickHandler === null
              ? () => {
                  this.cnmActionsVisible = true;
                }
              : btnActionsOptions.onClickHandler,
        },
      },
      {
        toolbar: 'bottom',
        location: 'before',
        widget: 'dxButton',
        locateInMenu: 'auto',
        visible: btnCancelOptions.visible,
        disabled: btnCancelOptions.disabled,
        options: {
          text: btnCancelOptions.text !== '' ? btnCancelOptions.text : 'Cancel',
          elementAttr: { class: 'd-round-button ' },
          onClick:
            btnCancelOptions.onClickHandler == null
              ? () => {
                  this.popupVisible = false;
                }
              : btnCancelOptions.onClickHandler,
        },
      },
      {
        toolbar: 'bottom',
        location: 'after',
        widget: 'dxButton',
        locateInMenu: 'auto',
        visible: btnRefreshOptions.visible,
        disabled: btnRefreshOptions.disabled,
        options: {
          text:
            btnRefreshOptions.text !== '' ? btnRefreshOptions.text : 'Refresh',
          type: 'success',
          elementAttr: { class: 'd-round-button' },
          onClick: btnRefreshOptions.onClickHandler,
        },
      },
      {
        toolbar: 'bottom',
        location: 'after',
        widget: 'dxButton',
        locateInMenu: 'auto',
        visible: btnSaveOptions.visible,
        disabled: btnSaveOptions.disabled,
        options: {
          icon: 'save',
          text: btnSaveOptions.text !== '' ? btnSaveOptions.text : 'Save',
          elementAttr: { class: 'd-round-button' },
          onClick: btnSaveOptions.onClickHandler,
        },
      },
      {
        toolbar: 'bottom',
        location: 'after',
        widget: 'dxButton',
        locateInMenu: 'auto',
        visible: btnSaveAndNewOptions.visible,
        disabled: btnSaveAndNewOptions.disabled,
        options: {
          type: 'default',
          elementAttr: { class: 'd-round-button' },
          onClick: btnSaveAndNewOptions.onClickHandler,
          text:
            btnSaveAndNewOptions.text !== ''
              ? btnSaveAndNewOptions.text
              : 'Save and New',
        },
      },
      {
        toolbar: 'bottom',
        location: 'after',
        widget: 'dxButton',
        locateInMenu: 'never',
        visible: btnSaveAndDoneOptions.visible,
        disabled: btnSaveAndDoneOptions.disabled,
        options: {
          text:
            btnSaveAndDoneOptions.text !== ''
              ? btnSaveAndDoneOptions.text
              : 'Save and Done',
          type: 'default',
          elementAttr: { class: 'd-round-button' },
          onClick: btnSaveAndDoneOptions.onClickHandler,
        },
      },
    ];

    return items;
  }

  public onPopupHidden(e) {
    this.popupHiddenEvent.emit();
    this.setScrollDisplayStatus();
  }

  protected setScrollDisplayStatus() {
    const hasShownPopup = $('body div').hasClass('d-con-popup');
    hasShownPopup
      ? $('body').css({ overflow: 'hidden' })
      : $('body').css({ overflow: 'auto' });
  }
}
