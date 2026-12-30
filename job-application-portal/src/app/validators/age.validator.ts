import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

export function minimumAgeValidator(minAge: number): ValidatorFn {

  return (control: AbstractControl): ValidationErrors | null => {

    const value = control.value;

    if (!value) return null;

    const dob = new Date(value + 'T00:00:00');

    if (isNaN(dob.getTime())) {
      return { invalidDate: true };
    }

    const today = new Date();

    if (dob > today) {
      return { futureDate: true };
    }

    let age = today.getFullYear() - dob.getFullYear();

    const monthDifference = today.getMonth() - dob.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < dob.getDate())
    ) {
      age--;
    }

    return age >= minAge ? null : { minimumAge: true };
  };
}
