import { Component } from '@angular/core';
import { FashionAPIService } from '../fashion-api.service';
import { Fashion } from '../models/Fashion';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-fashion-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './fashion-detail.component.html',
  styleUrls: ['./fashion-detail.component.css']
})
export class FashionDetailComponent {
  fashionId: string = '';
  fashion: Fashion | null = null;
  errMessage: string = '';

  constructor(private _service: FashionAPIService) {}

  search() {
    this.errMessage = '';
    this.fashion = null;

    if (!this.fashionId || this.fashionId.trim().length === 0) {
      this.errMessage = 'Vui lòng nhập Fashion ID';
      return;
    }

    this._service.getFashion(this.fashionId.trim()).subscribe({
      next: (data) => (this.fashion = data),
      error: (err) => (this.errMessage = err.message || err),
    });
  }
}