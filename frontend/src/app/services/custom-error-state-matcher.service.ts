import { Injectable } from '@angular/core';
import { AbstractControl, FormGroupDirective, NgForm } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';

/**
 * Servicio que implementa ErrorStateMatcher para controlar cuándo mostrar errores.
 * Muestra errores cuando el control es inválido Y (ha sido modificado, tocado o el formulario fue enviado).
 * 
 * @usageNotes
 * Inyectar en componentes y usar con [errorStateMatcher] en inputs de Material.
 * 
 * @example
 * constructor(public matcher: CustomErrorStateMatcherService) {}
 * 
 * <input matInput formControlName="email" [errorStateMatcher]="matcher">
 */
@Injectable({
  providedIn: 'root',
})
export class CustomErrorStateMatcherService  implements ErrorStateMatcher {
  isErrorState(
    control: AbstractControl | null,
    form: FormGroupDirective | NgForm | null
  ): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}
