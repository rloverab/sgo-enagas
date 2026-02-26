import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { DialogData } from '../../../interfaces/dialog-data';
import { MatButton } from '@angular/material/button';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { ApiService } from '../../../services/api.service';
import { UserResponse } from '../../../services/auth/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ph-designar',
  imports: [
    CommonModule,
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
  apiService: ApiService = inject(ApiService)
  // supervisores: string[] = ["Suppervisor 1","Suppervisor 1"]
  supervisores?: UserResponse[]
  // tecnicos: string[] = ["Técnico 1", "Técnico 2"]
  tecnicos?: UserResponse[]

  form: FormGroup = new FormGroup({
    phSupervisores: new FormControl([], [Validators.required]),
    phTecnicos: new FormControl([], [Validators.required])
  })

  ngOnInit(){
    this.apiService.getUsers()
    .then((e) => {
      this.supervisores = e;
      this.tecnicos = e;
    })    
  }

  onSubmit(){

  }
}
