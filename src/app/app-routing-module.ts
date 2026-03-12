import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { Product } from './product/product';
import { ProductDetail } from './product-detail/product-detail';

const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'contact', component: Contact },
  { path: 'product', component: Product },
  { path: 'product/:id', component: ProductDetail},
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', component: Error },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
