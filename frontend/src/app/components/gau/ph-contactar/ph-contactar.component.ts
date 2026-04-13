import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatRadioChange, MatRadioModule } from '@angular/material/radio';
import { DialogData } from '../../../interfaces/dialog-data';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxChange, MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-ph-contactar',
  standalone: true,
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
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ph-contactar.component.html',
  styleUrl: './ph-contactar.component.css'
})
export class PhContactarComponent {
  readonly dialogRef = inject(MatDialogRef<PhContactarComponent>)
  data: DialogData = inject(MAT_DIALOG_DATA);
  form: FormGroup = new FormGroup({})

  ngOnInit() {
    this.form = new FormGroup({
      contactoSolicitante: new FormControl(null, [Validators.required]),
      condicionesCumplidas: new FormControl(null, [Validators.required]),
      motivoNoCondiciones: new FormControl({ value: null, disabled: true }, [Validators.required, this.notJustSpaces]),
      opcionesFalloContacto: new FormGroup({
        falloNumeroIncorrecto: new FormControl(false),
        falloNoContesta: new FormControl(false),
        falloBuzonVoz: new FormControl(false),
        falloFueraDeServicio: new FormControl(false),
        falloLlamadaRechazada: new FormControl(false),
        falloPersonaIncorrecta: new FormControl(false),
        falloOtro: new FormControl(false)
      }, [this.atLeastOneCheckboxValidator]),
      falloOtroDescripcion: new FormControl({ value: null, disabled: true }, [Validators.required, this.notJustSpaces])
    });
  }

  checkBoxesItems = [
    { formControlName: 'falloNumeroIncorrecto', description: 'Número telefónico incorrecto o inválido' },
    { formControlName: 'falloNoContesta', description: 'No contesta' },
    { formControlName: 'falloBuzonVoz', description: 'Buzón de voz' },
    { formControlName: 'falloFueraDeServicio', description: 'Teléfono fuera de servicio o apagado' },
    { formControlName: 'falloLlamadaRechazada', description: 'Llamada rechazada' },
    { formControlName: 'falloPersonaIncorrecta', description: 'Persona contactada no es el solicitante ni su representante' },
    { formControlName: 'falloOtro', description: 'Otro' },
  ]

  onRadioChange(event: MatRadioChange) {
    switch (event.source.radioGroup.name) {
      case 'contactoSolicitante':
        switch (event.value) {
          case "si":
            this.form.get("condicionesCumplidas")?.enable()
            this.form.get("opcionesFalloContacto")?.reset()
            this.form.get("opcionesFalloContacto")?.disable()
            break;
          case "no":
            this.form.get("opcionesFalloContacto")?.enable()
            this.form.get("condicionesCumplidas")?.reset()
            this.form.get("condicionesCumplidas")?.disable()
            break;
        }
        break
      case 'condicionesCumplidas':
        switch (event.value) {
          case "si":
            this.form.get("motivoNoCondiciones")?.reset()
            this.form.get("motivoNoCondiciones")?.disable()
            break;
          case "no":
            this.form.get("motivoNoCondiciones")?.enable()
            break;
        }
        break
    }
    console.log(event.value)
  }

  onCheckBoxChange(event: MatCheckboxChange) {
    switch (event.source.id) {
      case 'falloNumeroIncorrecto':
        const formGroup = this.form.get("opcionesFalloContacto") as FormGroup
        const value = formGroup?.get(event.source.id)?.value as boolean

        for (const key of Object.keys(formGroup.controls)) {
          if (event.source.id == key) {
            continue
          }

          const formControl = formGroup.get(key)

          if (value) {
            formControl?.reset()
            formControl?.disable()
          } else {
            formControl?.enable()
          }
        }
        break
      case 'falloOtro':
        if (event.checked) {
          this.form.get("falloOtroDescripcion")?.enable()
        } else {
          this.form.get("falloOtroDescripcion")?.reset()
          this.form.get("falloOtroDescripcion")?.disable()
        }
        break
    }

  }

  notJustSpaces(control: AbstractControl): ValidationErrors | null {
    if (control.value && typeof control.value === 'string') {
      if (control.value.trim() === '') {
        return { notJustSpaces: true }
      }
    }
    return null
  }

  atLeastOneCheckboxValidator(control: AbstractControl): ValidationErrors | null {
    if (control instanceof FormGroup) {
      const isChecked = Object.keys(control.controls).some(
        key => control.controls[key].value
      );
      return isChecked ? null : { atLeastOneCheckbox: true };
    }
    return { atLeastOneCheckbox: true };
  }

  private getSelectedContactFailureOptions(): string[] {
    const formGroup = this.form.get('opcionesFalloContacto') as FormGroup
    const controls = Object.keys(formGroup.controls)
    let selectedOptions: string[] = []

    controls.forEach(c => {
      const control = formGroup.get(c)

      if (control?.value) {
        let description: string | undefined = undefined
        const item = this.checkBoxesItems.find(e => e.formControlName == c)
        
        description = item?.description

        // if (c === 'falloOtro') {
        //   const formControl = this.form.get('falloOtroDescripcion') as FormControl
        //   description = formControl.value as string

        // } else {
        //   const item = this.checkBoxesItems.find(e => e.formControlName == c)
        //   description = item?.description
        // }

        if (description) {
          selectedOptions.push(description)
        }
      }
    });

    return selectedOptions
  }

  confirm(){
    const controls = Object.keys(this.form.controls)
    let entrevistaTelefono: Record<string,any> = {};
    let data: Record<string,any> = {};

    controls.forEach(control => {
      const value = this.form.get(control)?.value
      const property = "entrevistaTelefono"
      if (value) {
        if (control == "opcionesFalloContacto") {
          const failures = this.getSelectedContactFailureOptions() as string[]
          data[control] = failures.length > 0 ? failures : undefined
        }else{
          data[control] = value as string
        }
      }
    })
    entrevistaTelefono["entrevistaTelefono"] = data
    this.dialogRef.close(entrevistaTelefono)
  }

  close(){
    this.dialogRef.close(false)
  }
}
