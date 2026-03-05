import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  productsImage = [
    {"ProductId":"p1","ProductName":"Coca","Price":100,"Image":"https://bizweb.dktcdn.net/thumb/grande/100/469/765/products/1503-9de8f3562b364e56b550ff30bc493122-2c0db7cc76fd4b7f8b3c767fb24bc277-d4f804d8fc474b4bae5f628ff0d632e0-master.jpg"},
    {"ProductId":"p2","ProductName":"Pepsi","Price":300,"Image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqDR3qveg8zjU2ST-1JHN1xbclnN4exEdUqg&s"},
    {"ProductId":"p3","ProductName":"Sting","Price":200,"Image":"https://cdnv2.tgdd.vn/bhx-static/bhx/Products/Images/3226/76519/bhx/nuoc-tang-luc-sting-dau-sleek-lon-330ml_202509291421449068.jpg"},
  ]

  constructor() { }
  
  getProductsWithImages() {
    return this.productsImage
  }
  
  getProductDetail(id:any) {
    return this.productsImage.find(x=>x.ProductId==id)
  }
}
