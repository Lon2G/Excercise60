import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listproducts',
  standalone: false,
  templateUrl: './listproducts.component.html',
  styleUrl: './listproducts.component.css'
})
export class ListproductsComponent {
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
  
  constructor(private router: Router) {}
  
  view_detail(pid: string) {
    this.router.navigate(['/san-pham', pid]);
  }
}
