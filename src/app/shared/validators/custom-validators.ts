import { AbstractControl, ValidationErrors } from '@angular/forms';

export class CustomValidators {

  // [A5] INTENTIONAL: ReDoS vulnerability -- catastrophic backtracking regex
  // Input like "aaaaaaaaaaaaaaaaaaaaaaaa@" will hang the browser
  static email(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const emailRegex = /^([a-zA-Z0-9._-]+)*@([a-zA-Z0-9._-]+)*\.([a-zA-Z]{2,})$/;
    return emailRegex.test(control.value) ? null : { email: true };
  }

  static minLength(min: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      return control.value.length >= min ? null : { minLength: { required: min, actual: control.value.length } };
    };
  }

  static required(control: AbstractControl): ValidationErrors | null {
    return control.value?.trim() ? null : { required: true };
  }
}
