import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DialogData } from '../../../interfaces/dialog-data';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ProcessExtract } from '../../../interfaces/process_extract';
import { Step } from '../../../interfaces/step_v2';
import { ApiService } from '../../../services/api.service';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-ph-check-list',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatStepperModule,
    MatFormFieldModule
  ],
  templateUrl: './ph-check-list.component.html',
  styleUrl: './ph-check-list.component.css',
})
export class PhCheckListComponent {
  readonly dialogRef = inject(MatDialogRef<PhCheckListComponent>)
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
  readonly processExtract: ProcessExtract = this.data.otherData.processExtract
  readonly currentStep: Step = this.data.otherData.currentStep
  readonly apiService: ApiService = inject(ApiService);

  form1 = new FormGroup({
    casco: new FormControl(false),
    guantes: new FormControl(false),
    gafas: new FormControl(false),
    calzado: new FormControl(false),
    braga: new FormControl(false),
    protectores: new FormControl(false)
  })
  form2 = new FormGroup({
    arregloMecanico: new FormControl(false),
    compresor: new FormControl(false),
    mangueraAltaPresion: new FormControl(false),
    radios: new FormControl(false),
    cantidadRadios: new FormControl(0),
    infladorPortatil: new FormControl(false),
    linterna: new FormControl(false),
    cintaMetrica: new FormControl(false),
    extensionElectrica: new FormControl(false),
    extintor: new FormControl(false),
    solucionJabonosa: new FormControl(false),
    esponja: new FormControl(false),
    cajaHerramientas: new FormControl(false),
    alicate: new FormControl(false),
    llavesAjustables15p: new FormControl(false),
    llavesAjustables12p: new FormControl(false),
    llavesTubo12p: new FormControl(false),
    llavesTubo8p: new FormControl(false),
    martillo: new FormControl(false),
    destornilladores: new FormControl(false),
    llavesFijas: new FormControl(false),
    llavesCombinadas: new FormControl(false),
    acopladorAire: new FormControl(false),
    codos: new FormControl(false),
    taponesMacho: new FormControl(false),
    taponesCapa: new FormControl(false),
    selladorRoscaLiquido: new FormControl(false),
    cintaSelladoPtfe: new FormControl(false),
    cintaEnmascarar: new FormControl(false)
  })
}
