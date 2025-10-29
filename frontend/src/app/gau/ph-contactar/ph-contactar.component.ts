import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { DialogData } from '../../interfaces/dialog-data';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-ph-contactar',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatRadioModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButtonModule,
    MatLabel,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule
  ],
  templateUrl: './ph-contactar.component.html',
  styleUrl: './ph-contactar.component.css'
})
export class PhContactarComponent {
  data: DialogData = inject(MAT_DIALOG_DATA);
  options: FormGroup = new FormGroup({
    huboContacto: new FormControl('', [Validators.required]),
    existenCondiciones: new FormControl('', [Validators.required]),
    nocOpciones: new FormGroup({
      nocNumeroIncorrecto: new FormControl(false),
      nocNoContestaContesta: new FormControl(false),
      nocBuzonDeVoz: new FormControl(false),
      nocFueraDeServicio: new FormControl(false),
      nocLlamadaRechazada: new FormControl(false),
      nocPersonaIncorrecta: new FormControl(false),
      nocOtro: new FormControl(false),
      nocOtroEspecificar: new FormControl(null, [Validators.required])
    })
  })
}
