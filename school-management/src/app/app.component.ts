import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { AuthService } from './shared/login/services/auth.service';
import dxDataGrid from 'devextreme/ui/data_grid';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  constructor(private authSer: AuthService) {
    dxDataGrid.defaultOptions({
      options: {
        loadPanel: null,
        wordWrapEnabled: false,
        showRowLines: true,
        rowAlternationEnabled: true,
        hoverStateEnabled: true,
        allowColumnResizing: true,
        showColumnLines: false,
        columnHidingEnabled: true,
        showBorders: false,
        allowColumnReordering: true,
        columnAutoWidth: true,
        columnResizingMode: 'widget',
        width: '100%',
        keyExpr: 'id',
        columnChooser: {
          enabled: true,
        },
        filterRow: {
          visible: true,
        },
        headerFilter: {
          visible: true,
        },
        paging: {
          pageSize: 100,
        },
        // pager: {
        //   visible:true,
        //   showPageSizeSelector: true,
        //   allowedPageSizes: [25, 50, 75, 100]
        // }
      },
    });
  }

  isAuthenticated() {
    return this.authSer.isLogin;
  }
}
