import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatTimepickerModule } from '@angular/material/timepicker';
import { MatButton } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { MatFormField, MatLabel, MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { DialogData } from '../../../interfaces/dialog-data';
import { ApiService } from '../../../services/api.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProcessExtract } from '../../../interfaces/process_extract';
import { Step } from '../../../interfaces/step_v2';

@Component({
  selector: 'app-ph-agendar-prueba',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatTimepickerModule,
    MatDatepickerModule,
    MatButton,
    MatInputModule,
    MatFormField,
    MatLabel,
    MatIconModule,
    MatSelectModule,
    ReactiveFormsModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ph-agendar-prueba.component.html',
  styleUrl: './ph-agendar-prueba.component.css',
})
export class PhAgendarPruebaComponent {
  readonly dialogRef = inject(MatDialogRef<PhAgendarPruebaComponent>);
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
  readonly processExtract: ProcessExtract = this.data.inputs?.["processExtract"]
  readonly currentStep: Step = this.data.inputs?.["currentStep"]
  readonly apiService: ApiService = inject(ApiService);

  form = new FormGroup({
    fechaHora: new FormControl<Date | null>(null, [Validators.required]),
    // fecha: new FormControl<Date | null>(null, [Validators.required]),
    // hora: new FormControl<string | null>(null, [Validators.required]),
    medioContacto: new FormControl<string | null>(null, [Validators.required]),
    observaciones: new FormControl<string | null>(null)
  })

  onSubmit() {
    if (this.form.valid) {
      const {fechaHora, medioContacto, observaciones} = this.form.value
      let key = "programacion";
      let record = { ...this.processExtract }

      record[key] = {
        fechaHoraUtc: fechaHora,
        fechaHoraLocal: fechaHora?.toLocaleString(),
        tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
        medioContacto: medioContacto,
        observaciones: observaciones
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
    }
  }

  confirm(text: string): void {
    this.dialogRef.close(text);
  }

  cancel(): void {
    this.dialogRef.close(undefined);
  }
}
