import { Component, inject } from '@angular/core';
import { DialogData } from '../../../interfaces/dialog-data';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-ph-ficha-tecnica',
  imports: [
    MatDialogModule
  ],
  templateUrl: './ph-ficha-tecnica.component.html',
  styleUrl: './ph-ficha-tecnica.component.css',
})
export class PhFichaTecnicaComponent {
  readonly dialogRef = inject(MatDialogRef<PhFichaTecnicaComponent>)
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
}
