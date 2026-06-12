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
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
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
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
  readonly processExtract: ProcessExtract = this.data.inputs?.["processExtract"] as ProcessExtract
  readonly currentStep: Step = this.data.inputs?.["currentStep"]
  readonly apiService: ApiService = inject(ApiService);
  leaders?: UserResponse[]
  supporters?: UserResponse[]
  users?: UserResponse[]

  form: FormGroup = new FormGroup({
    leaders: new FormControl(null, [Validators.required]),
    supporters: new FormControl([], [Validators.required])
  })


  onSubmit() {
    let key = "";
    let record = { ...this.processExtract }
    let fd = ""

    this.apiService.getServerTime().then(serverTime => {
      switch (this.currentStep.id) {
        case 'GAU_PH_DESIGNACION_PRINCIPAL':
          key = "personalGau"
          record[key] = {
            lideres: [this.form.get('leaders')?.value],
            apoyo: this.form.get('supporters')?.value,
            fechaDesignacion: serverTime
          }
          break;
        case 'GAU_PH_DESIGNACION_OPERACIONES':
          key = "personalGo"
          record[key] = {
            apoyo: this.form.get('supporters')?.value,
            fechaDesignacion: serverTime
          }
          break;
        default:
          this.dialogRef.close(undefined);
          return
      }

      this.apiService.updateActivity(record, false)
        .then(() => {
          this.confirm('main')
        })
        .catch(e => {
          console.error(e)
          this.cancel()
        })

      this.confirm('main')

    })

    // switch (this.currentStep.id) {
    //   case 'GAU_PH_DESIGNACION_PRINCIPAL':
    //     key = "personalGau"
    //     record[key] = {
    //       lideres: [this.form.get('leaders')?.value],
    //       apoyo: this.form.get('supporters')?.value,
    //       fechaDesignacion: fd
    //     }
    //     break;
    //   case 'GAU_PH_DESIGNACION_OPERACIONES':
    //     key = "personalGo"
    //     record[key] = {
    //       apoyo: this.form.get('supporters')?.value,
    //       fechaDesignacion: fd
    //     }
    //     break;
    //   default:
    //     this.dialogRef.close(undefined);
    //     return
    // }

    // this.apiService.updateActivity(record, false)
    //   .then(() => {
    //     this.confirm('main')
    //   })
    //   .catch(e => {
    //     console.error(e)
    //     this.cancel()
    //   })

    // this.confirm('main')
  }

  confirm(text: string): void {
    this.dialogRef.close(text);
  }

  cancel(): void {
    this.dialogRef.close(undefined);
  }

  ngOnInit() {
    // Datos para filtara la lista de personal. Importante para mas adelante
    const department = this.data.inputs?.["department;"]
    const positionLeaders = this.data.inputs?.["leaders"];
    const positionSupporters = this.data.inputs?.["supporters;"]

    const fieldLeaders = this.form.get("leaders");
    const fieldSupporters = this.form.get("supporters");

    this.apiService.getUsers(department)
      .then((e) => {
        console.log(e)
        this.leaders = e.filter(f => positionLeaders === f.position?.title);
        this.supporters = e.filter(f => positionSupporters === f.position?.title);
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

    if (this.data.inputs?.["leadersDisabled"]) {
      fieldLeaders?.disable();
      // fieldLeaders?.clearValidators();
      // fieldLeaders?.updateValueAndValidity();
    }
  }
}
