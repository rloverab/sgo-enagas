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
  form: FormGroup = new FormGroup({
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
    }),
    motivoSinCondiciones: new FormControl(null, [Validators.required])
  });

  checkBoxesItems = [
    {formControlName: 'nocNumeroIncorrecto', description:'Número telefónico incorrecto o inválido'},
    {formControlName: 'nocNoContestaContesta', description:'No contesta'},
    {formControlName: 'nocBuzonDeVoz', description:'Buzón de voz'},
    {formControlName: 'nocFueraDeServicio', description:'Teléfono fuera de servicio o apagado'},
    {formControlName: 'nocLlamadaRechazada', description:'Llamada rechazada'},
    {formControlName: 'nocPersonaIncorrecta', description:'Persona contactada no es el solicitante ni su representante'},
    {formControlName: 'nocOtro', description:'Otro'},
  ]

  updateNocOpciones() {
    const keyName1 = "nocOpciones"
    const keyName2 = "nocNumeroIncorrecto"
    const formGroup = this.form.get(keyName1) as FormGroup
    // const formGroup2 = formGroup1?.get(keyName2) as FormGroup
    const value = formGroup?.get(keyName2)?.value

    for (const key of Object.keys(formGroup.controls)) {      
      if (keyName2 == key) {
        continue
      }

      let formControl = formGroup.get(key)
      let ogValue = formControl?.value      
      let newValue = value ? null : ogValue
      
      formControl?.setValue(newValue)

      if (value) {
        formControl?.disable()
      }else{
        formControl?.enable()
      }
      
      if (newValue) {
        formGroup.get(keyName2)?.setValue(false)
      }
    }
  }

  // Evaluar funcion. No es mia. Ajustar de ser necesario
  atLeastOneCheckboxValidator(group: FormGroup): { [key: string]: boolean } | null {
    const controls = group.controls;
    const isChecked = Object.values(controls).some(control => control.value === true);
    return isChecked ? null : { 'atLeastOneCheckbox': true };
  }
}
