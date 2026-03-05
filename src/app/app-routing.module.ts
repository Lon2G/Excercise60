import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { About } from './about/about';
import { ListcustomerComponent } from './listcustomer/listcustomer.component';
import { Listcustomer2Component } from './listcustomer2/listcustomer2.component';
import { Listcustomer3Component } from './listcustomer3/listcustomer3.component';
import { NotfoundComponent } from './notfound/notfound.component';
import { ListproductsComponent } from './listproducts/listproducts.component';
import { ProductdetailComponent } from './productdetail/productdetail.component';
import { ServiceProductImageEventComponent } from './service-product-image-event/service-product-image-event.component';
import { ServiceProductImageEventDetailComponent } from './service-product-image-event-detail/service-product-image-event-detail.component';
import { FakeProductComponent } from './fake-product/fake-product.component';
import { Ex27Component } from './ex27/ex27.component';
import { Ex28Component } from './ex28/ex28.component';
import { FashionDetailComponent } from './fashion-detail/fashion-detail.component';
import { LoginComponent } from './login/login.component';

const routes: Routes = [
  { path: "", redirectTo: "login", pathMatch: "full" },
  { path: "gioi-thieu", component: About },
  { path: "khach-hang-1", component: ListcustomerComponent },
  { path: "khach-hang-2", component: Listcustomer2Component },
  { path: "khach-hang-3", component: Listcustomer3Component },
  { path: "san-pham", component: ListproductsComponent },
  { path: "san-pham/:id", component: ProductdetailComponent },

  { path: "service-product-image-event", component: ServiceProductImageEventComponent },
  { path: "service-product-image-event/:id", component: ServiceProductImageEventDetailComponent },

  { path: "ex26", component: FakeProductComponent },
  { path: "ex27", component: Ex27Component },
  { path: "ex28", component: Ex28Component },

  { path: "fashion-detail", component: FashionDetailComponent }, // Đặt route cho FashionDetailComponent

  { path: 'login', component: LoginComponent }, // Thêm route cho LoginComponent

  { path: '**', component: NotfoundComponent } // Đặt ** cuối cùng
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
