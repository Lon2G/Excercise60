import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { ListcustomerComponent } from './listcustomer/listcustomer.component';
import { Listcustomer2Component } from './listcustomer2/listcustomer2.component';
import { CustomerdetailComponent } from './customerdetail/customerdetail.component';
import { Listcustomer3Component } from './listcustomer3/listcustomer3.component';
import { About } from './about/about';
import { NotfoundComponent } from './notfound/notfound.component';
import { ListproductsComponent } from './listproducts/listproducts.component';
import { ProductdetailComponent } from './productdetail/productdetail.component';
import { ServiceProductImageEventComponent } from './service-product-image-event/service-product-image-event.component';
import { ServiceProductImageEventDetailComponent } from './service-product-image-event-detail/service-product-image-event-detail.component';
import { FakeProductComponent } from './fake-product/fake-product.component';
import { Ex27Component } from './ex27/ex27.component';
import { Ex28Component } from './ex28/ex28.component';

import { FashionComponent } from './fashion/fashion.component'; // ✅ Thêm vào imports (chỉ import nếu là standalone component)
import { LoginComponent } from './login/login.component';

@NgModule({
  declarations: [
    AppComponent,
    ListcustomerComponent,
    Listcustomer2Component,
    CustomerdetailComponent,
    Listcustomer3Component,
    About,
    NotfoundComponent,
    ListproductsComponent,
    ProductdetailComponent,
    ServiceProductImageEventComponent,
    ServiceProductImageEventDetailComponent,
    FakeProductComponent,
    Ex27Component,
    Ex28Component,
    // Không cần thêm FashionComponent vào declarations nếu nó là standalone component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule, // ✅ standalone component phải để ở imports
    FashionComponent, // ✅ Thêm FashionComponent vào imports nếu nó là standalone component
    LoginComponent, // Nếu LoginComponent là standalone thì cũng phải import vào đây
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }