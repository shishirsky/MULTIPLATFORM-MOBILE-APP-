
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ToastController,
  AlertController,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonIcon,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonItem,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonText
} from '@ionic/angular';

import { ExpenseService, Transaction } from '../services/expense';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonIcon,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonItem,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonText
  ]
})
export class HomePage {

  transactions: Transaction[] = [];

  type = 'Expense';
  amount: number | null = null;
  category = 'Food';
  description = '';
  date = new Date().toISOString().substring(0, 10);

  categories = [
    'Food',
    'Travel',
    'Shopping',
    'Bills',
    'Education',
    'Health',
    'Other'
  ];

  constructor(
    private expenseService: ExpenseService,
    private toastController: ToastController,
    private alertController: AlertController
  ) {
    this.loadTransactions();
  }

  loadTransactions() {
    this.transactions = this.expenseService.getTransactions();
  }

  async addTransaction() {

    if (!this.amount || this.amount <= 0 || !this.description.trim()) {

      const toast = await this.toastController.create({
        message: 'Please enter a valid amount and description!',
        duration: 2000,
        color: 'danger'
      });

      await toast.present();
      return;
    }

    const transaction: Transaction = {
      id: Date.now(),
      type: this.type,
      amount: this.amount,
      category: this.category,
      description: this.description,
      date: this.date
    };

    this.expenseService.addTransaction(transaction);

    this.amount = null;
    this.description = '';

    this.loadTransactions();

    const toast = await this.toastController.create({
      message: 'Transaction added successfully!',
      duration: 2000,
      color: 'success'
    });

    await toast.present();
  }

  async deleteTransaction(id: number) {

    const alert = await this.alertController.create({
      header: 'Delete Transaction',
      message: 'Are you sure you want to delete this transaction?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => {
            this.expenseService.deleteTransaction(id);
            this.loadTransactions();
          }
        }
      ]
    });

    await alert.present();
  }

  get income() {
    return this.expenseService.getIncome();
  }

  get expenses() {
    return this.expenseService.getExpenses();
  }

  get balance() {
    return this.expenseService.getBalance();
  }

}
