import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, FormGroupDirective, NgForm, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ErrorStateMatcher, provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { SharedOptionsService } from '../../services/shared-options.service';
import { KeyValue } from '../../models/key-value';
import { MatButtonModule } from '@angular/material/button';
import { AuthService, RegisterRequest } from '../../services/auth/auth.service';

export class CustomErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: AbstractControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;

    // Verifica si este control específico es 'confirmPassword'
    // const isConfirmPasswordControl = control?.parent?.get('password') !== null && control?.parent?.get('confirmPassword') === control;

    // if (isConfirmPasswordControl) {
    //   // Para el campo confirmPassword, considera el error del grupo
    //   const groupHasMismatchError = control?.parent?.hasError('mustMatch');
    //   // El control debe ser inválido (por el error de grupo o local) y el grupo debe tener el error específico
    //   // O que el formulario haya sido enviado
    //   return !!(control && control.invalid && (groupHasMismatchError || isSubmitted));
    // }

    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

export function mustMatch(controlName: string, matchingControlName: string): ValidatorFn | null{
  return (formGroup: AbstractControl) => {
    const control = formGroup.get(controlName);
    const matchingControl = formGroup.get(matchingControlName);

    if (!control || !matchingControl) {
      return null;
    }

    if (matchingControl.errors && !matchingControl.errors['mustMatch']) {
      return null;
    }

    if (control.value !== matchingControl.value) {
      matchingControl.setErrors({ mustMatch: true });
    } else {
      matchingControl.setErrors(null);
    }

    return null;
  };
}

@Component({
  selector: 'app-user',
  providers: [provideNativeDateAdapter()],
  imports: [
    MatDividerModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatButtonModule
  ],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  private readonly sharedOptionsService = inject(SharedOptionsService)
  private readonly authService = inject(AuthService)

  dependencias: KeyValue[] = []
  form: FormGroup = new FormGroup({
    name1: new FormControl(null, [Validators.required]),
    name2: new FormControl(null, []),
    lastName1: new FormControl(null, [Validators.required]),
    lastName2: new FormControl(null, []),
    docId: new FormControl(null, [Validators.required]),
    sex: new FormControl(null, [Validators.required]),
    birthdate: new FormControl(null, [Validators.required]),
    email: new FormControl(null, [Validators.required, Validators.email]),
    assignment: new FormControl(null, [Validators.required]),
    password: new FormControl(null, [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl(null, [Validators.required]),
  }, { validators: mustMatch('password', 'confirmPassword') })


  matcher = new CustomErrorStateMatcher()

  ngOnInit() {
    this.dependencias = this.sharedOptionsService.dependencias

    this.form.get("password")?.valueChanges.subscribe(() => {
      this.form.updateValueAndValidity()
    })

    this.form.get("confirmPassword")?.valueChanges.subscribe(() => {
      this.form.updateValueAndValidity()
    })
  }

  async onRegister(): Promise<void> {
    // let registerData: RegisterRequest = {}
    const keys = Object.keys(this.form.controls)
    let registerData: RegisterRequest = {}

    for (const key of keys) {
      const value = this.form.get(key)?.value

      if (value) {
        if (value instanceof Date) {
          registerData[key as keyof RegisterRequest] = value.toISOString().split("T")[0]
        } else {
          registerData[key as keyof RegisterRequest] = value
        }
        console.log(key, this.form.get(key)?.value)
      }
    }

    // console.log(registerData)

    const result = await this.authService.register(registerData)

    if (result) {
      console.log("Registro creado")
    } else {
      console.error("Error al registrar")
    }
  }
}
