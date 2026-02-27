import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { DialogData } from '../../../interfaces/dialog-data';
import { MatButtonModule } from '@angular/material/button';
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
  data: DialogData = inject(MAT_DIALOG_DATA);
  apiService: ApiService = inject(ApiService);
  supervisores?: UserResponse[]
  tecnicos?: UserResponse[]

  form: FormGroup = new FormGroup({
    phSupervisores: new FormControl(null, [Validators.required]),
    phTecnicos: new FormControl([], [Validators.required])
  })

  ngOnInit(){
    const department = this.data.otherData.department;
    const supervisor = this.data.otherData.supervisor;
    const technical = this.data.otherData.technical;

    this.apiService.getUsers(department)
    .then((e) => {
      this.supervisores = e.filter(f => f.position === supervisor);
      this.tecnicos = e.filter(f => f.position === technical);
    })    
  }

  onSubmit(){

  }
}
