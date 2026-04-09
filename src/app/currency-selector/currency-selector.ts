import { Component, Output, EventEmitter, Input } from '@angular/core';
import { Currency } from '../model/currency'

@Component({
  selector: 'app-currency-selector',
  standalone: false,
  templateUrl: './currency-selector.html',
  styleUrl: './currency-selector.css',
})
export class CurrencySelector {

  @Input() currencies: Currency[] = [];
  @Output() selectedCurrency = new EventEmitter<Currency>();
  selectCode(code: Currency){
    this.selectedCurrency.emit(code);
  }
}
