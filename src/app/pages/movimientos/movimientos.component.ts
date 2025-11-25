import {
  Component, ViewChild, inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxButtonModule,
  DxDataGridModule,
  DxDataGridComponent,
  DxDropDownButtonModule,
  DxSelectBoxModule,
  DxTextBoxModule,
} from 'devextreme-angular';

import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver-es';
import { jsPDF } from 'jspdf';

import { exportDataGrid as exportDataGridToPdf } from 'devextreme/pdf_exporter';
import { exportDataGrid as exportDataGridToXLSX } from 'devextreme/excel_exporter';
import DataSource from 'devextreme/data/data_source';
import notify from "devextreme/ui/notify";
import { DxDropDownButtonTypes } from 'devextreme-angular/ui/drop-down-button';
import { DxDataGridTypes } from 'devextreme-angular/ui/data-grid';

import { Contact, contactStatusList, ContactStatus, tiposGastoStatusList, } from 'src/app/types/contact';
import { DataService } from 'src/app/services';
import { formatPhone } from 'src/app/pipes/phone.pipe';
import { MovimientoService } from 'src/app/services/movimiento.service';


@Component({
  selector: 'app-movimientos',
  providers: [DataService],
  imports: [
    DxButtonModule,
    DxDataGridModule,
    DxDropDownButtonModule,
    DxSelectBoxModule,
    DxTextBoxModule,
    CommonModule
  ],
  templateUrl: './movimientos.component.html',
  styleUrl: './movimientos.component.scss',
})
export class MovimientosComponent {

  @ViewChild(DxDataGridComponent, { static: true }) dataGrid: DxDataGridComponent;

  private movimientoService = inject(MovimientoService);

  statusList = contactStatusList;

  isPanelOpened = false;

  isAddContactPopupOpened = false;

  userId: number;

  dataSource = new DataSource<any[], string>({
    key: 'id',
    load: () => new Promise((resolve, reject) => {
      this.movimientoService.getMovimientos().subscribe({
        next: (data: any) => resolve(data),
        error: ({ message }) => reject(message)
      })
    }),
  });

  getTipoTexto = (row) => {
    // row puede ser el objeto de la fila o el valor; ajusta si es necesario
    const tipo = row && row.tipo !== undefined ? row.tipo : (typeof row === 'number' ? row : null);
    return tipo === 1 ? 'Depósito' : tipo === 2 ? 'Gasto' : 'Desconocido';
  };

  onRowPrepared(e: any) {
    if (e.rowType === 'data') {
      const tipo = e.data.tipo;

      if (tipo === 1) {
        // Depósito
        e.rowElement.style.backgroundColor = '#ddffdd'; // Verde suave
      } else if (tipo === 2) {
        // Gasto
        e.rowElement.style.backgroundColor = '#ffdddd'; // Rojo suave
      }
    }
  }

  onCellPrepared(e: any) {
    if (e.rowType === 'data' && e.column.dataField === 'monto') {
      const tipo = e.data.tipo;

      if (tipo === 2) {
        e.cellElement.style.backgroundColor = '#ffdddd'; // rojo suave
        e.cellElement.style.color = 'red';
        e.cellElement.style.fontWeight = 'bold';
      } else if (tipo === 1) {
        e.cellElement.style.backgroundColor = '#ddffdd'; // verde suave
        e.cellElement.style.color = 'green';
        e.cellElement.style.fontWeight = 'bold';
      }

    }
  }



  addContact() {
    this.isAddContactPopupOpened = true;
  };

  refresh = () => {
    this.dataGrid.instance.refresh();
  };

  rowClick(e: DxDataGridTypes.RowClickEvent) {
    const { data } = e;

    this.userId = data.id;
    this.isPanelOpened = true;
  }

  onOpenedChange = (value: boolean) => {
    if (!value) {
      this.userId = null;
    }
  };

  onPinnedChange = () => {
    this.dataGrid.instance.updateDimensions();
  };

  customizePhoneCell = ({ value }) => value ? formatPhone(value) : undefined;

  onExporting(e) {
    if (e.format === 'pdf') {
      const doc = new jsPDF();
      exportDataGridToPdf({
        jsPDFDocument: doc,
        component: e.component,
      }).then(() => {
        doc.save('Contacts.pdf');
      });
    } else {
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Contacts');

      exportDataGridToXLSX({
        component: e.component,
        worksheet,
        autoFilterEnabled: true,
      }).then(() => {
        workbook.xlsx.writeBuffer().then((buffer) => {
          saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'Contacts.xlsx');
        });
      });
      e.cancel = true;
    }
  }

}
