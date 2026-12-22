import { Routes } from '@angular/router';
import { ExpenseList } from './components/expense-list/expense-list';
import { ExpenseForm } from './components/expense-form/expense-form';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'expenses', pathMatch: 'full' },
  { path: 'expenses', component: ExpenseList },
  { path: 'expenses/new', component: ExpenseForm },
    { path: 'expenses/new', component: ExpenseForm, canActivate: [authGuard] },
];