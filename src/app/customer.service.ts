import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
customers = [
    { id: 1, name: 'Putin', age: 30, picture: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQCt1elvZCe7UEukxtJKhRzLGYqGYjzOBlEF06rsBW_WXwwg3dvxMdOMNOxuQq4-1U9sxSxGK2uCVUgIaU' },
    { id: 2, name: 'Trump', age: 25, picture: 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTu-GSY_bXjggu92Go8I0Od4bEoIE-RnSuaCRmN5xcL4lfSDQI169Wyg5hK0VegSLUJjpqlG47veDZ33C0' },
    { id: 3, name: 'Obama', age: 35, picture: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTWPBo20GxBJpls5wZA_XQk00i7hBRbFInclg7GtUTbCGbAr3CAyoaOIAxsHcBaOH_jQ22iLpYvY6SUnqY' },
    { id: 4, name: 'Biden', age: 35, picture: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQMZ4Rs_x1zc1k9TnAmgxCHTFUxPFk_5Fz6RcKshykkk-BeAqbzX9yKAWjATsnpxEgZ69iM6d73MLrBki8' },
  ];
  constructor() { }

get_all_customers()
{
  return this.customers
}
get_customer_detail(id:string)
{
  let c=this.customers.find(x=>x.id==Number(id))
  return c
}
filter_customers_by_age(a:number,b:number)
{
  return this.customers.filter(c=>c.age>=a && c.age<=b)
}
}
