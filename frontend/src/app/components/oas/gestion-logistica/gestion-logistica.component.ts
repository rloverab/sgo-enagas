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
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-gestion-logistica',
  imports: [
    MatDialogModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatRadioModule,
    MatCheckboxModule,
    MatInputModule,
    MatIconModule
  ],
  templateUrl: './gestion-logistica.component.html',
  styleUrl: './gestion-logistica.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GestionLogisticaComponent {
  readonly dialogRef = inject(MatDialogRef<GestionLogisticaComponent>)
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
  readonly processExtract: ProcessExtract = this.data.inputs?.["processExtract"] as ProcessExtract
  readonly currentStep: Step = this.data.inputs?.["currentStep"]
  readonly apiService: ApiService = inject(ApiService);

  sigLogistica = signal<boolean>(false)
  sigViaticos = signal<boolean>(false)
  sigTransporte = signal<boolean>(false)

  ctlLogistica = new FormControl(null, [Validators.required]);
  ctlViaticos = new FormControl(false)
  ctlTransporte = new FormControl(false)
  ctlMontoEstimado = new FormControl(null, [Validators.required])
  ctlDestino = new FormControl(null, [Validators.required])
  ctlObservaciones = new FormControl({ value: null, disabled: true })

  frmLogistica = new FormGroup({
    viaticos: this.ctlViaticos,
    transporte: this.ctlTransporte
  }, { validators: [minSelectedCheckbox(1)] })
  frmMain = new FormGroup({
    logistica: this.ctlLogistica,
    formLogistica: this.frmLogistica,
    montoEstimado: this.ctlMontoEstimado,
    destino: this.ctlDestino,
    observaciones: this.ctlObservaciones
  })

  ngOnInit() {
    this.ctlLogistica.valueChanges.subscribe(e => {
      if (e !== null) {
        this.ctlObservaciones.enable()
        if (e) {
          this.enableField()
        } else {
          this.disableFields()
        }
      } else {
        this.ctlObservaciones.disable()
        this.disableFields()
      }
    })

    this.ctlViaticos.valueChanges.subscribe(e => {
      this.sigViaticos.set(!!e)

      if (e) {
        this.ctlMontoEstimado.enable();
      } else {
        this.ctlMontoEstimado.disable();
        this.ctlMontoEstimado.reset()
        this.ctlMontoEstimado.updateValueAndValidity();
      }
    })

    this.ctlTransporte.valueChanges.subscribe(e => {
      this.sigTransporte.set(!!e)

      if (e) {
        this.ctlDestino.enable();
      } else {
        this.ctlDestino.disable();
        this.ctlDestino.reset()
        this.ctlDestino.updateValueAndValidity();
      }
    })
  }

  enableField() {
    this.sigLogistica.set(true)
    this.frmLogistica.enable()
  }

  disableFields() {
    this.sigLogistica.set(false)

    this.frmLogistica.disable()
    this.ctlMontoEstimado.disable()
    this.ctlDestino.disable()

    this.frmLogistica.reset()
    this.ctlMontoEstimado.reset()
    this.ctlDestino.reset()

    this.frmLogistica.updateValueAndValidity
    this.ctlMontoEstimado.updateValueAndValidity()
    this.ctlDestino.updateValueAndValidity()
  }

  onSubmit() {
    let key = "logistica";
    let record = { ...this.processExtract }

    record[key] = {
      "seRequiereLogistica": this.ctlLogistica.value
    }

    if (this.ctlLogistica.value) {
      record[key] = {
        ...record[key],
        "seRequiereViaticos": this.ctlViaticos.value
      }

      if (this.ctlViaticos.value) {
        record[key] = {
          ...record[key],
          "montoEstimadoViaticos": this.ctlMontoEstimado.value
        }
      }
    }

    if (this.ctlTransporte.value) {
      record[key] = {
        ...record[key],
        "seRequiereTransporte": this.ctlTransporte.value
      }

      if (this.ctlTransporte.value) {
        record[key] = {
          ...record[key],
          "destinoTransporte": this.ctlDestino.value
        }
      }
    }

    if (this.ctlObservaciones.value) {
      record[key] = {
        ...record[key],
        "observaciones": this.ctlObservaciones.value
      }
    }

    this.apiService.updateActivity(record)
      .then(() => {
        this.confirm('main')
      })
      .catch(e => {
        console.error(e)
        this.cancel()
      })

    this.confirm('main')
  }

  confirm(text: string): void {
    this.dialogRef.close(text);
  }

  cancel(): void {
    this.dialogRef.close(undefined);
  }
}
