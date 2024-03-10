import { Injectable } from '@angular/core';
import { ServiceBase } from 'src/app/global/base-class/service-base';
function _window(): any {
  return window;
}
@Injectable({
  providedIn: 'root',
})
export class FeesService extends ServiceBase {
  constructor() {
    super();
  }

  get nativeWindow(): any {
    return _window();
  }

  
}
