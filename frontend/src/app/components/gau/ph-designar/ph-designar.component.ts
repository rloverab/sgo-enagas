import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { DialogData } from '../../../interfaces/dialog-data';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-ph-designar',
  imports: [
    MatDialogModule, 
    MatButton
  ],
  templateUrl: './ph-designar.component.html',
  styleUrl: './ph-designar.component.css'
})
export class PhDesignarComponent {
  data: DialogData = inject(MAT_DIALOG_DATA);
  supervisores: string[] = []
  personal: string[] = []
}
