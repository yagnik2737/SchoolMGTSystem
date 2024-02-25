import { Component } from '@angular/core';

@Component({
  selector: 'app-whatsapp-us',
  templateUrl: './whatsapp-us.component.html',
  styleUrls: ['./whatsapp-us.component.scss'],
})
export class WhatsappUsComponent {
  massagestr: any = null;
  tempdisplaypop: boolean = false;
  visiblepop: boolean = false;
  onclickwhatsapp() {
    this.visiblepop = true;
    if (!this.tempdisplaypop) {
      setTimeout(() => {
        this.massagestr =
          'WelCome In Vision International<br> May I help You ?';
      }, 2000);
    }
    this.tempdisplaypop = true;
  }

  msg: any;
  onHidden(e: any) {
    this.visiblepop = false;
  }
}
