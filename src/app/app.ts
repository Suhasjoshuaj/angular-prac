import { Component, signal } from '@angular/core';
import { CurrencyService } from './currency-service';
import { Currency } from './model/currency'

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('currency-selector-app');
  currencies: Currency[] = [];
  constructor(private y: CurrencyService){
    this.currencies = this.y.getCurrencies();
  }

  finalCurrency : Currency | null = null;
  setFinalCurrency(x:Currency){
    this.finalCurrency = x;
  }
}
