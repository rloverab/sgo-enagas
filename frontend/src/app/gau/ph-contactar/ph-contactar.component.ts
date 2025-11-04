import { Component, inject } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatRadioChange, MatRadioModule } from '@angular/material/radio';
import { DialogData } from '../../interfaces/dialog-data';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxChange, MatCheckboxModule } from '@angular/material/checkbox';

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
  form: FormGroup = new FormGroup({})

  ngOnInit() {
    this.form = new FormGroup({
      contactMadeWithApplicant: new FormControl(null, [Validators.required]),
      conditionsMet: new FormControl(null, [Validators.required]),
      reasonConditionsNotMet: new FormControl({ value: null, disabled: true }, [Validators.required, this.notJustSpaces]),
      contactFailureOptions: new FormGroup({
        contactFailureWrongNumber: new FormControl(false),
        contactFailureNoAnswer: new FormControl(false),
        contactFailureVoicemail: new FormControl(false),
        contactFailureOutOfService: new FormControl(false),
        contactFailureCallRejected: new FormControl(false),
        contactFailureWrongPerson: new FormControl(false),
        contactFailureOther: new FormControl(false)
      }, [this.atLeastOneCheckboxValidator]),
      contactFailureOtherDescription: new FormControl({ value: null, disabled: true }, [Validators.required, this.notJustSpaces])
    });
  }

  checkBoxesItems = [
    { formControlName: 'contactFailureWrongNumber', description: 'Número telefónico incorrecto o inválido' },
    { formControlName: 'contactFailureNoAnswer', description: 'No contesta' },
    { formControlName: 'contactFailureVoicemail', description: 'Buzón de voz' },
    { formControlName: 'contactFailureOutOfService', description: 'Teléfono fuera de servicio o apagado' },
    { formControlName: 'contactFailureCallRejected', description: 'Llamada rechazada' },
    { formControlName: 'contactFailureWrongPerson', description: 'Persona contactada no es el solicitante ni su representante' },
    { formControlName: 'contactFailureOther', description: 'Otro' },
  ]

  onRadioChange(event: MatRadioChange) {
    switch (event.source.radioGroup.name) {
      case 'contactMadeWithApplicant':
        switch (event.value) {
          case "si":
            this.form.get("conditionsMet")?.enable()
            this.form.get("contactFailureOptions")?.reset()
            this.form.get("contactFailureOptions")?.disable()
            break;
          case "no":
            this.form.get("conditionsMet")?.reset()
            this.form.get("conditionsMet")?.disable()
            this.form.get("contactFailureOptions")?.enable()
            break;
        }
        break
      case 'conditionsMet':
        switch (event.value) {
          case "si":
            this.form.get("reasonConditionsNotMet")?.reset()
            this.form.get("reasonConditionsNotMet")?.disable()
            break;
          case "no":
            this.form.get("reasonConditionsNotMet")?.enable()
            break;
        }
        break
    }
  }

  onCheckBoxChange(event: MatCheckboxChange) {
    switch (event.source.id) {
      case 'contactFailureWrongNumber':
        const formGroup = this.form.get("contactFailureOptions") as FormGroup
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
      case 'contactFailureOther':
        if (event.checked) {
          this.form.get("contactFailureOtherDescription")?.enable()
        } else {
          this.form.get("contactFailureOtherDescription")?.reset()
          this.form.get("contactFailureOtherDescription")?.disable()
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
    const formGroup = this.form.get('contactFailureOptions') as FormGroup
    const controls = Object.keys(formGroup.controls)
    let selectedOptions: string[] = []

    controls.forEach(c => {
      const control = formGroup.get(c)

      if (control?.value) {
        let description: string | undefined = undefined

        if (c === 'contactFailureOther') {
          const formControl = this.form.get('contactFailureOtherDescription') as FormControl
          description = formControl.value as string

        } else {
          const item = this.checkBoxesItems.find(e => e.formControlName == c)
          description = item?.description
        }

        if (description) {
          selectedOptions.push(description)
        }
      }
    });

    return selectedOptions
  }

  onSubmit(){
    const controls = Object.keys(this.form.controls)
    let data: Record<string,any> = {};

    controls.forEach(control => {
      const value = this.form.get(control)?.value

      if (value) {
        if (control == "contactFailureOptions") {
          data[control] = this.getSelectedContactFailureOptions() as string[]
        }else{
          data[control] = value as string
        }
      }
    })

    console.log(JSON.stringify(data))
  }
}
