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
import { FormPopupComponent } from 'src/app/components';
import { TiposGastoService } from 'src/app/services/tipos-gasto.service';
import { PresupuestoTipoGastoService } from 'src/app/services/presupuesto-tipo-gasto.service';
import { FormNewPresupuestoComponent } from 'src/app/components/form-new-presupuesto/form-new-presupuesto.component';

@Component({
  selector: 'app-presupuesto-tipo-gasto',
  providers: [DataService],
  imports: [
    DxButtonModule,
    DxDataGridModule,
    DxDropDownButtonModule,
    DxSelectBoxModule,
    DxTextBoxModule,
    FormPopupComponent,
    CommonModule,
    FormNewPresupuestoComponent
  ],
  templateUrl: './presupuesto-tipo-gasto.component.html',
  styleUrl: './presupuesto-tipo-gasto.component.scss',
})
export class PresupuestoTipoGastoComponent {
  @ViewChild(DxDataGridComponent, { static: true }) dataGrid: DxDataGridComponent;

  @ViewChild(FormNewPresupuestoComponent, { static: false }) formNewPresupuestoComponent: FormNewPresupuestoComponent;

  private presupuestoTipoGastoService = inject(PresupuestoTipoGastoService);
  private tiposGastoService = inject(TiposGastoService);

  statusList = contactStatusList;

  isPanelOpened = false;

  isAddContactPopupOpened = false;

  userId: number;

  dataSource = new DataSource<any[], string>({
    key: 'id',
    load: () => new Promise((resolve, reject) => {
      this.presupuestoTipoGastoService.getPresupuestoTipoGasto().subscribe({
        next: (data: any) => resolve(data),
        error: ({ message }) => reject(message)
      })
    }),
  });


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

  onClickSaveNewContact = () => {

    const { tipoGastoId, monto, montoEjecutado, anioMes } = this.formNewPresupuestoComponent.getNewContactData();

    const fecha = new Date(anioMes);

    const anioMesFormateado =
      `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`;

    const anioMesFormateada = anioMesFormateado.toString();

    this.presupuestoTipoGastoService.createPresupuestoTipoGasto({ tipoGastoId, monto, montoEjecutado, anioMes: anioMesFormateada }).subscribe({
      next: () => {
        this.isAddContactPopupOpened = false;
        notify({
          message: `Nuevo presupuesto, El monto es de ${monto} para el año-mes ${anioMes}`,
          position: { at: 'bottom center', my: 'bottom center' }
        },
          'success');
        this.refresh();
      },
      error: ({ message }) => {
        notify({
          message: `Error al crear el tipo de gasto: ${message}`,
          position: { at: 'bottom center', my: 'bottom center' }
        },
          'error');
      }
    });
  };

}
