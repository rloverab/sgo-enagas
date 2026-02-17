import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validador para número telefónico fijo venezolano
 * Formato: 02xx-xxxxxxx (10 dígitos totales + guion)
 * Ej: 0212-1234567, 0241-9876543
 */
export function fixedPhoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    // Regex para fijo: 02 + 2 dígitos + guion + 7 dígitos
    const fixedPattern = /^02\d{2}-\d{7}$/;
    
    return fixedPattern.test(control.value) ? null : { invalidFixedPhone: true };
  };
}

/**
 * Validador para número telefónico móvil venezolano
 * Formato: 04xx-xxxxxxx (10 dígitos totales + guion)
 * Ej: 0412-1234567, 0414-9876543, 0424-5555555
 */
export function mobilePhoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    // Regex para móvil: 04 + 2 dígitos + guion + 7 dígitos
    const mobilePattern = /^04\d{2}-\d{7}$/;
    
    return mobilePattern.test(control.value) ? null : { invalidMobilePhone: true };
  };
}

/**
 * Validador para cualquier número telefónico venezolano (fijo o móvil)
 * Formato: 02xx-xxxxxxx o 04xx-xxxxxxx
 */
export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    // Regex combinado: 02 o 04 + 2 dígitos + guion + 7 dígitos
    const phonePattern = /^0[24]\d{2}-\d{7}$/;
    
    return phonePattern.test(control.value) ? null : { invalidVenezuelanPhone: true };
  };
}

/**
 * Validador más flexible: acepta con o sin guion, con espacios, con paréntesis
 * Formatos aceptados:
 * - 0212-1234567
 * - 02121234567
 * - 0212 1234567
 * - (0212) 1234567
 */
export function phoneFlexibleValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    // Eliminar caracteres no numéricos excepto el primer 0
    const cleaned = control.value.replace(/[^\d]/g, '');
    
    // Debe tener exactamente 11 dígitos (0 + 10 dígitos)
    if (cleaned.length !== 11 || cleaned[0] !== '0') {
      return { invalidVenezuelanPhone: true };
    }

    // Verificar que empiece con 02 o 04
    const startsWithValidCode = /^0[24]/.test(cleaned);
    
    return startsWithValidCode ? null : { invalidVenezuelanPhone: true };
  };
}