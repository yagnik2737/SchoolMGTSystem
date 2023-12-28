import { NgxSpinnerService } from 'ngx-spinner';

export class ListBase {
  public isDataProcessing: boolean = false;
  constructor(public spinner: NgxSpinnerService) {}

  ToggleLoadingPanel(Position: boolean) {
    if (Position) {
      this.spinner.show();
    } else {
      this.spinner.hide();
    }
  }
}
