import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordStrengthValidator(): ValidatorFn {

  return (control: AbstractControl): ValidationErrors | null => {

    const value = control.value || '';

    const errors = {
      minlength: value.length < 6,
      uppercase: !/[A-Z]/.test(value),
      lowercase: !/[a-z]/.test(value),
      number: !/[0-9]/.test(value),
      special: !/[^A-Za-z0-9\s]/.test(value),
      whitespace: /\s/.test(value)
    };

    const invalid = Object.values(errors).some(Boolean);

    return invalid ? { passwordStrength: errors } : null;
  };
}
