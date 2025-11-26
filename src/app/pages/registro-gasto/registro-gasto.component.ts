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
import { NewTipoGastoComponent } from 'src/app/components/new-tipo-gasto/new-tipo-gasto.component';
import { DepositoService } from 'src/app/services/deposito.service';
import { FondoMonetarioService } from 'src/app/services/fondo-monetario.service';
import { FormNewDepositoComponent } from 'src/app/components/form-new-deposito/form-new-deposito.component';
import { RegistroGastoService } from 'src/app/services/registro-gasto.service';
import { DxoMasterDetailModule } from 'devextreme-angular/ui/nested';
import { Router } from '@angular/router';


@Component({
  selector: 'app-registro-gasto',
  providers: [DataService],
  imports: [
    DxButtonModule,
    DxDataGridModule,
    DxDropDownButtonModule,
    DxSelectBoxModule,
    DxTextBoxModule,
    FormPopupComponent,
    CommonModule,
    FormNewDepositoComponent,
    DxoMasterDetailModule
  ],
  templateUrl: './registro-gasto.component.html',
  styleUrl: './registro-gasto.component.scss',
})
export class RegistroGastoComponent {

  @ViewChild(DxDataGridComponent, { static: true }) dataGrid: DxDataGridComponent;

  @ViewChild(FormNewDepositoComponent, { static: false }) formNewDepositoComponent: FormNewDepositoComponent;

  private registroGastoService = inject(RegistroGastoService);
  private fondoMonetarioService = inject(FondoMonetarioService);
  private router = inject(Router);

  statusList = contactStatusList;

  isPanelOpened = false;

  isAddContactPopupOpened = false;

  userId: number;

    dataSource = new DataSource<any[], string>({
    key: 'id',
    load: () =>
      new Promise((resolve, reject) => {
        Promise.all([
          this.registroGastoService.getRegistroGastos().toPromise(),
          this.fondoMonetarioService.getFondoMonetario().toPromise()
        ])
          .then(([depositos, fondos]: [any[], any[]]) => {
  
            const fondosMap = new Map(
              (fondos as any[]).map(f => [f.id, f.nombre])
            );
  
            const resultado = depositos.map(dep => ({
              ...dep,
              fondoNombre: fondosMap.get(dep.fondoMonetarioId) ?? "Sin nombre"
            }));
  
            resolve(resultado);
          })
          .catch((err) => reject(err));
      }),
  });

  addContact() {
    this.router.navigate(['/form-new-registro-gasto']);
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
    /* const { fondoMonetarioId, descripcion, monto, fecha } = this.formNewDepositoComponent.getNewContactData();
    this.depositoService.createDeposito({ fondoMonetarioId, descripcion, monto, fecha }).subscribe({
      next: () => {
        this.isAddContactPopupOpened = false;
        notify({
          message: `Nuevo deposito, con un monto de ${monto} y descripción: ${descripcion} creado exitosamente.`,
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
    }); */
  };

}
