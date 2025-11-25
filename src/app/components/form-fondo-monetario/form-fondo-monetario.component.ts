import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxTextBoxModule,
  DxFormModule,
  DxValidatorModule,
  DxNumberBoxModule,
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
  
    getSizeQualifier = getSizeQualifier;
  
    getNewContactData = ()=> ({
      ...this.newFondoMonetario
    })
    
}
