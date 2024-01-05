import { Component } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ListBase } from 'src/app/global/base-class/List-base';
import { GridListHelper } from 'src/app/global/helpers/GridListHelper';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';

@Component({
  selector: 'app-subject-list',
  templateUrl: './subject-list.component.html',
  styleUrls: ['./subject-list.component.scss'],
})
export class SubjectListComponent extends ListBase {
  constructor(
    private spin: NgxSpinnerService,
    public gridListHelper: GridListHelper
  ) {
    super(spin);
  }

  public onGrdUsersToolbarPreparing(e: any) {
    this.gridListHelper.getListGrdToolbarItems(
      false,
      e,
      new ButtonOptions('', true, this.onBtnRefreshClick),
      new ButtonOptions('', false, null),
      null
    );
  }

  public onGrdUsersRowClick(e) {
    this.gridListHelper.onDoubleClick(e);
  }

  onBtnRefreshClick = () => {};
  datasource: Array<any> = [];
  onBtnAddSubjectClicked() {}

  onBtnEditClick(data: any) {}
  onBtnDeleteClick(id: any) {}
}
