import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-productdetail',
  standalone: false,
  templateUrl: './productdetail.component.html',
  styleUrl: './productdetail.component.css'
})
export class ProductdetailComponent implements OnInit {
  products = [
    {
      "id": "p1",
      "name": "Coca",
      "price": "15",
      "image": "https://bizweb.dktcdn.net/thumb/grande/100/469/765/products/1503-9de8f3562b364e56b550ff30bc493122-2c0db7cc76fd4b7f8b3c767fb24bc277-d4f804d8fc474b4bae5f628ff0d632e0-master.jpg"
    },
    {
      "id": "p2",
      "name": "Pepsi",
      "price": "12",
      "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqDR3qveg8zjU2ST-1JHN1xbclnN4exEdUqg&s"
    },
    {
      "id": "p3",
      "name": "Sting",
      "price": "10",
      "image": "https://cdnv2.tgdd.vn/bhx-static/bhx/Products/Images/3226/76519/bhx/nuoc-tang-luc-sting-dau-sleek-lon-330ml_202509291421449068.jpg"
    },
    {
      "id": "p4",
      "name": "Fanta",
      "price": "11",
      "image": "https://cdnv2.tgdd.vn/bhx-static/bhx/Products/Images/2443/193332/bhx/z-2_202411041516031783.jpg"
    }
  ];
  
  product: any;
  
  constructor(private router: Router, private activeRouter: ActivatedRoute) {}
  
  ngOnInit() {
    this.activeRouter.paramMap.subscribe(params => {
      const productId = params.get('id');
      this.product = this.products.find(p => p.id === productId);
    });
  }
}
