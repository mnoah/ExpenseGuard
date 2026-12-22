import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Expense } from '../models/expense';
import { CategorySuggestion } from '../models/category-suggestion';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5050/api/expenses';

  getExpenses(): Observable<Expense[]> {
    return this.http.get<Expense[]>(this.apiUrl);
  }

  addExpense(expense: Omit<Expense, 'id'>): Observable<Expense> {
    return this.http.post<Expense>(this.apiUrl, expense);
    
  }

    suggestCategory(description: string, amount: number): Observable<CategorySuggestion> {
    return this.http.post<CategorySuggestion>(`${this.apiUrl}/categorize`, { description, amount });
  }
}
