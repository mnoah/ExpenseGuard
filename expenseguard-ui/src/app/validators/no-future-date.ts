import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function noFutureDate(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;   // the date string, e.g. "2026-11-21"

    if (!value) {
      return null;   // empty is Validators.required's job, not this one's
    }

    // TODO (your part): compare the value to today's date.
    //   If it's in the future → return { futureDate: true };
    //   Otherwise           → return null;
    const today = new Date().toLocaleDateString('en-CA');

    return value > today ? {futureDate: true} : null;
  };
}