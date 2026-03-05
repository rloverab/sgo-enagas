import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {MatTimepickerModule} from '@angular/material/timepicker';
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

@Component({
  selector: 'app-ph-agendar-prueba',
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
  data: DialogData = inject(MAT_DIALOG_DATA);
  apiService: ApiService = inject(ApiService);

  form = new FormGroup({
    fecha: new FormControl<Date | null>(null, [Validators.required]),
    hora: new FormControl<string | null>(null, [Validators.required]),
    medioContacto: new FormControl<string | null>(null, [Validators.required]),
    observacion: new FormControl<string | null>(null, [Validators.required])
  })

  confirm(text: string): void {
    this.dialogRef.close(text);
  }

  cancel(): void {
    this.dialogRef.close(undefined);
  }
}
