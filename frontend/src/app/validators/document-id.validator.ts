import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validador para Cédula de Identidad Venezolana
 * Formato: V-12345678, E-12345678, J-12345678, G-12345678, P-12345678
 */
export function documentIdValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null; // No validar si está vacío (dejar eso para Validators.required)
    }

    // Regex para cédula: letra (V,E,J,G,P) + guion + 7-9 dígitos
    const cedulaPattern = /^[VEJGP]-\d{7,9}$/i;
    
    return cedulaPattern.test(control.value) ? null : { invalidVenezuelanId: true };
  };
}

/**
 * Validador para RIF Venezolano
 * Formato: V-12345678-0, J-12345678-9
 */
export function rifValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    // Regex para RIF: letra + guion + 7-9 dígitos + guion + 1 dígito
    const rifPattern = /^[VEJGP]-\d{7,9}-\d$/i;
    
    return rifPattern.test(control.value) ? null : { invalidRif: true };
  };
}

/**
 * Validador combinado: acepta Cédula o RIF
 */
export function documentIdOrRifValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    const cedulaPattern = /^[VEJGP]-\d{7,9}$/i;
    const rifPattern = /^[VEJGP]-\d{7,9}-\d$/i;
    
    const isValid = cedulaPattern.test(control.value) || rifPattern.test(control.value);
    
    return isValid ? null : { invalidVenezuelanIdOrRif: true };
  };
}