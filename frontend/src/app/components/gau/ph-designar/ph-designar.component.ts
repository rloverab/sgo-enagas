import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { DialogData } from '../../../interfaces/dialog-data';
import { MatButtonModule } from '@angular/material/button';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { ApiService } from '../../../services/api.service';
import { UserResponse } from '../../../services/auth/auth.service';
import { CommonModule } from '@angular/common';
import { ProcessExtract } from '../../../interfaces/process_extract';
import { Step } from '../../../interfaces/step_v2';

@Component({
  selector: 'app-ph-designar',
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    // FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,  
  templateUrl: './ph-designar.component.html',
  styleUrl: './ph-designar.component.css'
})
export class PhDesignarComponent {
  readonly dialogRef = inject(MatDialogRef<PhDesignarComponent>)
  data: DialogData = inject(MAT_DIALOG_DATA);
  apiService: ApiService = inject(ApiService);
  leaders?: UserResponse[]
  supporters?: UserResponse[]
  users?: UserResponse[]
  readonly processExtract: ProcessExtract = this.data.otherData.processExtract
  readonly currentStep: Step = this.data.otherData.currentStep

  form: FormGroup = new FormGroup({
    leaders: new FormControl(null, [Validators.required]),
    supporters: new FormControl([], [Validators.required])
  })

  ngOnInit() {
    // Datos para filtara la lista de personal. Importante para mas adelante
    const department = this.data.otherData.department;
    const positionLeaders = this.data.otherData.leaders;
    const positionSupporters = this.data.otherData.supporters;
    const fieldLeaders = this.form.get("leaders");
    const fieldSupporters = this.form.get("supporters");

    this.apiService.getUsers(department)
      .then((e) => {
        this.leaders = e.filter(f => positionLeaders.includes(f.position));
        this.supporters = e.filter(f => positionSupporters.includes(f.position));
        // this.leaders = e
        // this.supporters = e
      })

    this.leaders = this.users
    this.form.get("leaders")?.valueChanges.subscribe(e => {
      const leader = this.form.get("leaders")?.value
      const selected = this.form.get("supporters")?.value as UserResponse[];

      this.supporters = this.leaders?.filter(e => e !== leader)
      fieldSupporters?.setValue(selected.filter(e => e !== leader))
    })

    if (this.data.otherData?.leadersDisabled) {
      fieldLeaders?.disable();
      // fieldLeaders?.clearValidators();
      // fieldLeaders?.updateValueAndValidity();
    }



  }

  onSubmit() {
    let key = "";
    let record = {...this.processExtract}

    switch (this.currentStep.id) {
      case 'DESIGNACION_PRINCIPAL':
        key = "personalGau"
        record[key] = {
          lideres: [this.form.get('leaders')?.value],
          apoyo: this.form.get('supporters')?.value
        }
        break;
      case 'DESIGNACION_OPERACIONES':
        key = "personalGo"
        record[key] = {
          apoyo: this.form.get('supporters')?.value
        }
        break;
      default:
        this.dialogRef.close(undefined);
        return
    }

    
    console.log(record)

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
