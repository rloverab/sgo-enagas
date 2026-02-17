import { AbstractControl, FormGroupDirective, NgForm } from "@angular/forms";
import { ErrorStateMatcher } from "@angular/material/core";

/**
 * Controla cuándo mostrar errores en formularios de Angular Material.
 * 
 * Muestra errores solo después de que el usuario interactúe con el campo
 * (dirty/touched) o envíe el formulario (submitted), evitando errores prematuros.
 * 
 * @example
 * matcher = new AppErrorStateMatcher();
 * 
 * <input matInput [errorStateMatcher]="matcher">
 */
export class AppErrorStateMatcher implements ErrorStateMatcher {
    isErrorState(
        control: AbstractControl | null,
        form: FormGroupDirective | NgForm | null
    ): boolean {
        const isSubmitted = form && form.submitted;
        return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
    }
}
