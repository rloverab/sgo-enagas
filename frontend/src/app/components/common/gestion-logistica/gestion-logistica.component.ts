import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { DialogData } from '../../../interfaces/dialog-data';
import { ProcessExtract } from '../../../interfaces/process_extract';
import { Step } from '../../../interfaces/step_v2';
import { ApiService } from '../../../services/api.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { minSelectedCheckbox } from '../../../validators/selected-checkbox.validator';
import { MatInput } from "@angular/material/input";

@Component({
  selector: 'app-gestion-logistica',
  imports: [
    MatDialogModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatRadioModule,
    MatCheckboxModule,
    MatInput,
  ],
  templateUrl: './gestion-logistica.component.html',
  styleUrl: './gestion-logistica.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GestionLogisticaComponent {
  readonly dialogRef = inject(MatDialogRef<GestionLogisticaComponent>)
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
  readonly processExtract: ProcessExtract = this.data.otherData.processExtract
  readonly currentStep: Step = this.data.otherData.currentStep
  readonly apiService: ApiService = inject(ApiService);

  logisticaSi = signal<boolean>(false)

  formLogistica = new FormGroup({
    transporte: new FormControl(false),
    viaticos: new FormControl(false),
  }, { validators: [minSelectedCheckbox(1)] })  

  form = new FormGroup({
    logistica: new FormControl(null, [Validators.required]),
    formLogistica: this.formLogistica,
    montoEstimado: new FormControl(null, [Validators.required]),
    destino: new FormControl(null, [Validators.required]),
    observaciones: new FormControl({value: null, disabled:true})
  })
  
  ngOnInit() {
    const logistica = this.form.get('logistica')

    logistica?.valueChanges.subscribe(e => {
      let control = this.form.get('observaciones')
      
      if (e !== null) {
        control?.enable()
        this.logisticaSi.set(e)
      }else{
        control?.disable()
      }
    })
  }

  onSubmit() {
    console.log(this.form.get("requiereLogistica")?.value)
  }

  confirm(text: string): void {
    this.dialogRef.close(text);
  }

  cancel(): void {
    this.dialogRef.close(undefined);
  }
}
