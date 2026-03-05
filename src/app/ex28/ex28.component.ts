import { Component, OnInit } from '@angular/core';
import { BitcoinService } from '../myservice/bitcoin.service';
import { IBitcoinPrice } from '../myclass/bitcoin-price';

@Component({
  selector: 'app-ex28',
  standalone: false,
  templateUrl: './ex28.component.html',
  styleUrl: './ex28.component.css'
})
export class Ex28Component implements OnInit {
  bitcoinData: IBitcoinPrice | null = null;
  errMessage: string = '';

  constructor(private _service: BitcoinService) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this._service.getBitcoinData().subscribe({
      next: (data) => { this.bitcoinData = data; },
      error: (err) => {
        this.errMessage = err.message;
      }
    });
  }
}
