import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxTextBoxModule,
  DxFormModule,
  DxValidatorModule,
} from 'devextreme-angular';
import {
  FormTextboxComponent
} from 'src/app/components';
import { getSizeQualifier } from 'src/app/services';


@Component({
  selector: 'app-new-tipo-gasto',
  imports: [
      DxTextBoxModule,
      DxFormModule,
      DxValidatorModule,
      FormTextboxComponent,
      CommonModule
    ],
  templateUrl: './new-tipo-gasto.component.html',
  styleUrl: './new-tipo-gasto.component.scss',
})
export class NewTipoGastoComponent {
  newTipoGasto = {
    nombre: '',
    descripcion: '',
    color: '#FFFFFF'
  };

  getSizeQualifier = getSizeQualifier;

  getNewContactData = ()=> ({
    ...this.newTipoGasto
  })
}
