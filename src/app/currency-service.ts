import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CurrencyService {
  currencies = [{
    code: 'INR',
    name: 'Indian Rupee'
  }, {
    code: 'USD',
    name: 'US Dollar'
  }, {
    code: 'EUR',
    name: 'Euro'
  }];

  getCurrencies(){
    return this.currencies;
  }
}
