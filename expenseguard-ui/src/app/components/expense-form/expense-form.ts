import { Component, inject, signal } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { ExpenseService } from '../../services/expense-service';
import { CategorySuggestion } from '../../models/category-suggestion';
import { noFutureDate } from '../../validators/no-future-date';

@Component({
  selector: 'app-expense-form',
  imports: [ReactiveFormsModule, RouterLink, PercentPipe],   // + PercentPipe
  templateUrl: './expense-form.html',
  styleUrl: './expense-form.css',
})

export class ExpenseForm {
  private fb = inject(FormBuilder);
  private expenseService = inject(ExpenseService);
  private router = inject(Router);

  categories = ['Travel', 'Meals', 'Equipment', 'Software', 'Other'];

    // ---- AI suggestion state ----
  // Each signal is one piece of state the screen shows.
  suggestion   = signal<CategorySuggestion | null>(null);  // the AI's answer (null = none yet)
  suggesting   = signal(false);                            // true while waiting for the API
  suggestError = signal<string | null>(null);              // error message to show (null = no error)

  // Called when the user clicks "Suggest category".
  suggestCategory() {
    // 1. Read the current values from the form.
    const { description, amount } = this.form.getRawValue();

    // 2. Don't call the API without a description — show the field's error instead.
    if (!description.trim()) {
      this.form.controls.description.markAsTouched();
      return;
    }

    // 3. Enter the "loading" state and clear any old error.
    this.suggesting.set(true);
    this.suggestError.set(null);

    // 4. Call the API.
    this.expenseService.suggestCategory(description, amount)
      .pipe(
        // 5. When the call finishes (success OR failure), leave the loading state.
        finalize(() => this.suggesting.set(false))
      )
      .subscribe({
        // 6a. Success: save the suggestion and fill in the category dropdown.
        next: (s) => {
          this.suggestion.set(s);
          this.form.controls.category.setValue(s.category);
          this.form.controls.category.markAsTouched();
        },
        // 6b. Failure (API down, Azure error, etc.): show a friendly message.
        error: () => {
          this.suggestError.set("Couldn't get a suggestion. Please pick a category yourself.");
        },
      });
  }

  form = this.fb.nonNullable.group({
    description: ['', [Validators.required, Validators.maxLength(100)]],
    category: ['', Validators.required],
    amount: [0, [Validators.required, Validators.min(0.01)]],
       date: ['', [Validators.required, noFutureDate()]],
  });

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.expenseService.addExpense(this.form.getRawValue())
      .subscribe(() => this.router.navigate(['/expenses']));
  }
}