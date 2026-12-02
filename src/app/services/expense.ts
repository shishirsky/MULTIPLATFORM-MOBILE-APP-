import { Injectable } from '@angular/core';

export interface Transaction {
  id: number;
  type: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  transactions: Transaction[] = [];

  constructor() {
    this.loadData();
  }

  addTransaction(transaction: Transaction) {
    this.transactions.push(transaction);
    this.saveData();
  }

  getTransactions() {
    return this.transactions;
  }

  deleteTransaction(id: number) {
    this.transactions = this.transactions.filter(item => item.id !== id);
    this.saveData();
  }

  getIncome() {
    return this.transactions
      .filter(item => item.type === 'Income')
      .reduce((total, item) => total + item.amount, 0);
  }

  getExpenses() {
    return this.transactions
      .filter(item => item.type === 'Expense')
      .reduce((total, item) => total + item.amount, 0);
  }

  getBalance() {
    return this.getIncome() - this.getExpenses();
  }

  saveData() {
    localStorage.setItem('transactions', JSON.stringify(this.transactions));
  }

  loadData() {
    const data = localStorage.getItem('transactions');
    if (data) {
      this.transactions = JSON.parse(data);
    }
  }
}