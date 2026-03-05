import { Component } from '@angular/core';
import { FakeProductServiceService } from '../myservice/fake-product-service.service';

@Component({
  selector: 'app-ex27',
  standalone: false,
  templateUrl: './ex27.component.html',
  styleUrl: './ex27.component.css'
})
export class Ex27Component {
  data: any;
  errMessage: string = '';

  constructor(private _service: FakeProductServiceService) {
    this._service.getFakeProductData().subscribe({
      next: (data) => { this.data = data },
      error: (err) => { this.errMessage = err }
    });
  }
}
