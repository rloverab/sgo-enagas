import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validador personalizado que asegura que dos campos coincidan.
 * Preserva otros errores existentes en el control de coincidencia.
 * 
 * @param controlName - Nombre del control principal (ej: 'password')
 * @param matchingControlName - Nombre del control que debe coincidir (ej: 'confirmPassword')
 * @returns ValidatorFn que se aplica al FormGroup
 * 
 * @example
 * this.form = this.fb.group({
 *   password: ['', Validators.required],
 *   confirmPassword: ['', Validators.required]
 * }, { validators: mustMatch('password', 'confirmPassword') });
 */
export function mustMatch(controlName: string, matchingControlName: string): ValidatorFn {
  return (formGroup: AbstractControl): ValidationErrors | null => {
    const control = formGroup.get(controlName);
    const matchingControl = formGroup.get(matchingControlName);

    if (!control || !matchingControl) {
      return null;
    }

    // Preservar errores existentes
    const existingErrors = { ...matchingControl.errors };
    delete existingErrors['mustMatch'];

    if (control.value !== matchingControl.value) {
      matchingControl.setErrors({ ...existingErrors, mustMatch: true });
    } else {
      matchingControl.setErrors(Object.keys(existingErrors).length === 0 ? null : existingErrors);
    }

    return null;
  };
}