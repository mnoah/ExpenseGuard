import { Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe, DatePipe } from '@angular/common';
import { ExpenseService } from '../../services/expense-service';

@Component({
  selector: 'app-expense-list',
  imports: [AsyncPipe, CurrencyPipe, DatePipe],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList {
  private expenseService = inject(ExpenseService);
  expenses$ = this.expenseService.getExpenses();
}