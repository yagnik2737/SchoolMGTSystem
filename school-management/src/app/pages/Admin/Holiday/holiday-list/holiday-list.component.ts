import { Component } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ListBase } from 'src/app/global/base-class/List-base';
import { GridListHelper } from 'src/app/global/helpers/GridListHelper';
import { ButtonOptions } from 'src/app/global/helpers/utility-classes';

@Component({
  selector: 'app-holiday-list',
  templateUrl: './holiday-list.component.html',
  styleUrls: ['./holiday-list.component.scss'],
})
export class HolidayListComponent extends ListBase {
  dtsHoliday: Array<any> = [];
  onAddHoliday() {}

  constructor(
    private gridListHelper: GridListHelper,
    public spin: NgxSpinnerService
  ) {
    super(spin);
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

  onBtnDeleteClick(data: any) {}

  onBtnEditClick(data: any) {}

  onBtnRefreshClick = () => {};
}
