import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { DialogData } from '../../../interfaces/dialog-data';
import { MatButtonModule } from '@angular/material/button';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { ApiService } from '../../../services/api.service';
import { UserResponse } from '../../../services/auth/auth.service';
import { CommonModule } from '@angular/common';
import { ProcessExtract } from '../../../interfaces/process_extract';
import { Step } from '../../../interfaces/step_v2';
import { PersonalDesignado } from '../../../interfaces/personal-designado';

@Component({
  selector: 'app-ph-designar',
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule
  ],
  templateUrl: './ph-designar.component.html',
  styleUrl: './ph-designar.component.css'
})
export class PhDesignarComponent {
  readonly dialogRef = inject(MatDialogRef<PhDesignarComponent>)
  data: DialogData = inject(MAT_DIALOG_DATA);
  apiService: ApiService = inject(ApiService);
  supervisores?: UserResponse[]
  tecnicos?: UserResponse[]
  readonly processExtract: ProcessExtract = this.data.otherData.processExtract
  readonly currentStep: Step = this.data.otherData.currentStep

  form: FormGroup = new FormGroup({
    supervisores: new FormControl(null, [Validators.required]),
    tecnicos: new FormControl([], [Validators.required])
  })

  ngOnInit() {
    // Datos para filtara la lista de personal. Importante para mas adelante
    const department = this.data.otherData.department;
    const supervisor = this.data.otherData.supervisor;
    const technical = this.data.otherData.technical;

    this.apiService.getUsers(department)
      .then((e) => {
        this.supervisores = e.filter(f => f.position === supervisor);
        this.tecnicos = e.filter(f => f.position === technical);
      })
  }

  onSubmit() {
    let key = "";

    switch (this.currentStep.id) {
      case 'DESIGNACION_PRINCIPAL':
        key = "personalGau"
        break;
      case 'SOLICITUD_OPERACIONES':
        key = "personalGo"
        break;
      default:
        this.dialogRef.close(undefined);
        return
    }

    const record = {
      ...this.processExtract,
      [key]: {
        supervisores: [this.form.get('supervisores')?.value],
        tecnicos: this.form.get('tecnicos')?.value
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
    // this.dialogRef.close(this.processExtract.nextStep?.id);
  }

  confirm(text: string): void {

    this.dialogRef.close(text);
  }

  cancel(): void {
    this.dialogRef.close(undefined);
  }
}
