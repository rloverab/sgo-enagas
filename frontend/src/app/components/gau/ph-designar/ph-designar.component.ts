import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { DialogData } from '../../../interfaces/dialog-data';
import { MatButton } from '@angular/material/button';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-ph-designar',
  imports: [
    MatDialogModule, 
    MatButton,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule
  ],
  templateUrl: './ph-designar.component.html',
  styleUrl: './ph-designar.component.css'
})
export class PhDesignarComponent {
  data: DialogData = inject(MAT_DIALOG_DATA);
  supervisores: string[] = ["Suppervisor 1","Suppervisor 1"]
  tecnicos: string[] = ["Técnico 1", "Técnico 2"]

  form: FormGroup = new FormGroup({
    phSupervisores: new FormControl([], [Validators.required]),
    phTecnico: new FormControl([], [Validators.required])
  })

  onSubmit(){

  }
}
