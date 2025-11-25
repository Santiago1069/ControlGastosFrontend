import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxTextBoxModule,
  DxFormModule,
  DxValidatorModule,
  DxNumberBoxModule,
  DxSelectBoxModule,
  DxDateBoxModule,
} from 'devextreme-angular';
import { getSizeQualifier } from 'src/app/services';
import { TiposGastoService } from 'src/app/services/tipos-gasto.service';

@Component({
  selector: 'app-form-new-presupuesto',
  imports: [
    DxTextBoxModule,
    DxFormModule,
    DxValidatorModule,
    DxNumberBoxModule,
    DxSelectBoxModule,
    DxDateBoxModule,
    CommonModule
  ],
  templateUrl: './form-new-presupuesto.component.html',
  styleUrl: './form-new-presupuesto.component.scss',
})
export class FormNewPresupuestoComponent {

  private tiposGastoService = inject(TiposGastoService);

  tiposGastoList: any[] = [];

  newPresupuesto = {
    tipoGastoId: '',
    monto: 0,
    montoEjecutado: 0,
    anioMes: ''
  };

  constructor() {
    this.loadTiposGasto();
  }

  getSizeQualifier = getSizeQualifier;

  loadTiposGasto() {
    this.tiposGastoService.getTiposGasto().subscribe({
      next: (data: any) => {
        this.tiposGastoList = data;
      },
      error: (err) => console.error('Error al cargar tipos de gasto', err)
    });
  }

  getNewContactData = () => ({
    ...this.newPresupuesto
  });

}
