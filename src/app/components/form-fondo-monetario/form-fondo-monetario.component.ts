import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxTextBoxModule,
  DxFormModule,
  DxValidatorModule,
  DxNumberBoxModule,
  DxSelectBoxModule,
} from 'devextreme-angular';
import {
  FormTextboxComponent
} from 'src/app/components';
import { getSizeQualifier } from 'src/app/services';


@Component({
  selector: 'app-form-fondo-monetario',
  imports: [
      DxTextBoxModule,
      DxFormModule,
      DxValidatorModule,
      FormTextboxComponent,
      DxNumberBoxModule,
      DxSelectBoxModule,
      CommonModule
  ],
  templateUrl: './form-fondo-monetario.component.html',
  styleUrl: './form-fondo-monetario.component.scss',
})
export class FormFondoMonetarioComponent {

    newFondoMonetario = {
      nombre: '',
      descripcion: '',
      tipo: 0,
      saldoActual: 0
    };

    tiposFondo = [
      { id: 1, nombre: "Cuenta" },
      { id: 2, nombre: "Caja Menuda" }
    ];

  
    getSizeQualifier = getSizeQualifier;
  
    getNewContactData = ()=> ({
      ...this.newFondoMonetario
    })
    
}
