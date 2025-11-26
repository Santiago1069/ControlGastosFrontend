import {Component, inject, OnInit} from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  DxButtonModule,
  DxDropDownButtonModule,
  DxTabPanelModule,
  DxValidationGroupModule,
  DxScrollViewModule,
  DxLoadPanelModule,
  DxFormModule,
  DxSelectBoxModule,
  DxTextAreaModule,
  DxTextBoxModule,
  DxDateBoxModule,
  DxNumberBoxModule,
  DxListModule,
  DxValidatorModule,
} from 'devextreme-angular';
import { DxToolbarModule } from 'devextreme-angular/ui/toolbar';

import {
  CardActivitiesComponent,
  CardNotesComponent,
  CardMessagesComponent,
  CardMenuComponent,
  FormTextboxComponent,
  StatusIndicatorComponent,
  FormDateboxComponent,
  ToolbarFormComponent,
} from 'src/app/components';
import { Task } from 'src/app/types/task';
import { DataService, getSizeQualifier } from 'src/app/services';
import { TaskFormComponent } from 'src/app/components/library/task-form/task-form.component';
import { Activity } from 'src/app/types/activities';
import { FondoMonetarioService } from 'src/app/services/fondo-monetario.service';
import { DxoToolbarModule } from 'devextreme-angular/ui/nested';
import { TiposGastoService } from 'src/app/services/tipos-gasto.service';
import { RegistroGastoService } from 'src/app/services/registro-gasto.service';

const DEFAULT_TASK_ID = 1;

@Component({
  selector: 'app-form-new-registro-gasto',
  providers: [ DataService ],
  imports: [
    DxButtonModule,
    DxDropDownButtonModule,
    DxTabPanelModule,
    DxValidationGroupModule,
    DxToolbarModule,

    CardActivitiesComponent,
    CardNotesComponent,
    CardMessagesComponent,
    TaskFormComponent,
    DxScrollViewModule,
    CommonModule,
    DxLoadPanelModule,
    DxFormModule,
    DxSelectBoxModule,
    DxTextAreaModule,
    DxTextBoxModule,
    DxDateBoxModule,
    DxNumberBoxModule,

    DxListModule,
        CardMenuComponent,
        DxValidatorModule,

            FormTextboxComponent,
            StatusIndicatorComponent,
            FormDateboxComponent,
            ToolbarFormComponent
            
  ],
  templateUrl: './form-new-registro-gasto.component.html',
  styleUrl: './form-new-registro-gasto.component.scss',
})
export class FormNewRegistroGastoComponent implements OnInit {
 private service = inject(DataService);

  private route = inject(ActivatedRoute);
  private fondoMonetarioService = inject(FondoMonetarioService);
  private tiposGastoService = inject(TiposGastoService);
  private registroGastoService = inject(RegistroGastoService);

  private location = inject(Location);

  task: Task;

  taskId: number;

  taskName = 'Loading...';

  isLoading = false;
  showBy? = false;
  isEditing = true;
  fondosMonetariosList: any[] = [];
  tiposGastoList: any[] = [];

  activities: Activity[] = [
  {
    name: "Revisión de documentos",
    date: "2025-01-15",
    manager: "Carlos López"
  },
  {
    name: "Reunión con el cliente",
    date: "2025-01-18",
    manager: "María Fernández"
  }]

    activityMenuItems: Array<{ text: string }> = [
    { text: 'View Details' },
    { text: 'Delete Record' },
  ];

  nodeText = '';

  add = (e) => {
      this.newGasto.detalles.push({ ...this.detallesGasto });
      this.detallesGasto = {
        tipoGastoId: null,
        monto: 0,
        descripcion: ''
      };
    };

  
  newGasto = {
    fecha: '',
    fondoMonetarioId: null,
    observaciones: '',
    nombreComercio: '',
    tipoDocumento: 0,
    detalles: []
  };

  detallesGasto = {
    tipoGastoId: null,
    monto: 0,
    descripcion: ''
  };

  tipoDocumentoOptions = [
    { id: '1', nombre: 'Factura' },
    { id: '2', nombre: 'Recibo' },
    { id: '3', nombre: 'Otro' },
  ];

  getSizeQualifier = getSizeQualifier;

  constructor() {
    const id = parseInt(this.route.snapshot.queryParamMap.get('id'), 10);
    this.taskId = id || DEFAULT_TASK_ID;
    this.loadFondosMonetarios();
    this.loadTiposGasto();
  }

  loadData = () => {
    this.service.getTask(this.taskId).subscribe((data) => {
      this.task = data;
      this.taskName = 'Nuevo Registro de Gasto';
      this.isLoading = false;
    });
  };

  loadFondosMonetarios() {
    this.fondoMonetarioService.getFondoMonetario().subscribe({
      next: (data: any) => {
        this.fondosMonetariosList = data;
      },
      error: (err) => console.error('Error al cargar tipos de gasto', err)
    });
  }

  loadTiposGasto() {
    this.tiposGastoService.getTiposGasto().subscribe({
      next: (data: any) => {
        this.tiposGastoList = data;
      },
      error: (err) => console.error('Error al cargar tipos de gasto', err)
    });
  }

  getTipoGastoNombre(id: number): string {
  return this.tiposGastoList.find(x => x.id === id)?.nombre || '';
}


  ngOnInit(): void {
    this.loadData();
  }

  refresh = () => {
    this.isLoading = true;
    this.loadData();
  }

  navigateBack(): void {
    this.location.back()
  }

  guardarRegistroGasto() {
    this.registroGastoService.createRegistroGasto(this.newGasto).subscribe({
      next: (response) => {
        console.log('Registro de gasto guardado exitosamente:', response);
        this.navigateBack();
      },
      error: (error) => {
        console.error('Error al guardar el registro de gasto:', error);
      }
    });
  };
}
