import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AbstractControl, FormControl, FormGroup, FormGroupDirective, NgForm, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { ErrorStateMatcher, provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { SharedOptionsService } from '../../services/shared-options.service';
import { MatButtonModule } from '@angular/material/button';
import { AuthService, RegisterRequest } from '../../services/auth/auth.service';
import { Router } from '@angular/router';
import { Department } from '../../interfaces/department';
import { AppErrorStateMatcher } from '../../utils/app-error-state-matcher';

export class CustomErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: AbstractControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;

    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

export function mustMatch(controlName: string, matchingControlName: string): ValidatorFn | null {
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
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './user.component.css',
})
export class UserComponent {
  private readonly sharedOptionsService = inject(SharedOptionsService)
  private readonly authService = inject(AuthService)
  private snackBar = inject(MatSnackBar);
  private router = inject(Router)

  matcher = new AppErrorStateMatcher()
  minLengthPassword = 8
  // dependencias: KeyValue[] = []
  dependencias: Department[] = []
  selectedDependencia: Department | null = null
  form: FormGroup = new FormGroup({
    name1: new FormControl(null, [Validators.required]),
    name2: new FormControl(null, []),
    lastName1: new FormControl(null, [Validators.required]),
    lastName2: new FormControl(null, []),
    docId: new FormControl(null, [Validators.required]),
    sex: new FormControl(null, [Validators.required]),
    birthDate: new FormControl(null, [Validators.required]),
    email: new FormControl(null, [Validators.required, Validators.email]),
    department: new FormControl(null, [Validators.required]),    
    position: new FormControl({ value: null, disabled: true }, [Validators.required]),
    password: new FormControl(null, [Validators.required, Validators.minLength(this.minLengthPassword)]),
    confirmPassword: new FormControl(null, [Validators.required]),
  }, { validators: mustMatch('password', 'confirmPassword') })


  // matcher = new CustomErrorStateMatcher()

  ngOnInit() {
    this.dependencias = this.sharedOptionsService.dependencias

    this.form.get("password")?.valueChanges.subscribe(() => {
      this.form.updateValueAndValidity()
    })

    this.form.get("confirmPassword")?.valueChanges.subscribe(() => {
      this.form.updateValueAndValidity()
    })

    this.form.get('department')?.valueChanges.subscribe(selectedDependencia => {
      const position = this.form.get('position')

      // position?.reset()

      if (selectedDependencia) {
        const dept = this.dependencias.find(d => d === selectedDependencia);
        this.selectedDependencia = dept ?? null;
        position?.reset()


        if (this.selectedDependencia && this.selectedDependencia.positions && this.selectedDependencia.positions.length > 0) {
          position?.enable()
        } else {
          position?.disable()
        }

      } else {
        this.selectedDependencia = null;
        position?.reset()
        position?.disable()
      }

      // this.form.get('position')?.reset()
      // position?.reset()
    })
  }

  async onRegister(): Promise<void> {
    if (this.form.invalid) {
      // Opcional: marcar todos los campos como tocados para mostrar errores
      this.form.markAllAsTouched();
      return;
    }

    // Extraer valores del formulario de forma segura
    const rawData = this.form.getRawValue(); // Angular FormGroup method

    // Mapear solo los campos que existen en RegisterRequest
    let registerData: RegisterRequest = {
      ...rawData,
    };

    // Convertir fechas si es necesario (solo campos específicos)
    if (registerData.birthDate instanceof Date) {
      registerData.birthDate = registerData.birthDate.toISOString().split('T')[0];
    }

    try {
      console.log(registerData)
      await this.authService.register(registerData);

      this.snackBar.open("Usuario registrado exitósamente.", undefined, {
        duration: 3000,
        verticalPosition: 'top'
      })
      this.router.navigate(["/dashboard"])
    } catch (error) {
      if (error instanceof Error) {
        this.snackBar.open(`Error de registro: ${error.message}`, undefined, {
          duration: 3000,
          verticalPosition: 'top'
        })
      } else {
        this.snackBar.open(
          "Ocurrió un error inesperado al registrar.", undefined, {
          duration: 3000,
          verticalPosition: 'top'
        })
      }
    }
  }
}
