import { ValidatorFn, AbstractControl, ValidationErrors, FormGroup } from "@angular/forms";

export function minSelectedCheckbox(min: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const formGroup = control as FormGroup;
        const checkedCount = Object.keys(formGroup.controls).filter(key => formGroup.controls[key].value).length
        return checkedCount >= min ? null : { minSelected: true };
    }
}

export function maxSelectedCheckbox(max: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const formGroup = control as FormGroup;
        const checkedCount = Object.keys(formGroup.controls).filter(key => formGroup.controls[key].value).length
        return checkedCount <= max ? null : { maxSelected: true };
    }
}