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
import { FondoMonetarioService } from 'src/app/services/fondo-monetario.service';
import { FormTextboxComponent } from '../utils/form-textbox/form-textbox.component';

@Component({
  selector: 'app-form-new-deposito',
    imports: [
    DxTextBoxModule,
    DxFormModule,
    DxValidatorModule,
    DxNumberBoxModule,
    DxSelectBoxModule,
    FormTextboxComponent,
    DxDateBoxModule,
    CommonModule
  ],
  templateUrl: './form-new-deposito.component.html',
  styleUrl: './form-new-deposito.component.scss',
})
export class FormNewDepositoComponent {

  private fondoMonetarioService = inject(FondoMonetarioService);

  tiposGastoList: any[] = [];

  newDeposito = {
    fondoMonetarioId: '',
    monto: 0,
    descripcion: '',
    fecha: new Date()
  };

  constructor() {
    this.loadTiposGasto();
  }

  getSizeQualifier = getSizeQualifier;

  loadTiposGasto() {
    this.fondoMonetarioService.getFondoMonetario().subscribe({
      next: (data: any) => {
        this.tiposGastoList = data;
      },
      error: (err) => console.error('Error al cargar tipos de gasto', err)
    });
  }

  getNewContactData = () => ({
    ...this.newDeposito
  });


}
