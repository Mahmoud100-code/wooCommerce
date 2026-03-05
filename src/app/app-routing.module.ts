import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent }              from './pages/home/home.component';
import { ShopComponent }              from './pages/shop/shop.component';
import { ProductDetailComponent }     from './pages/product-detail/product-detail.component';
import { CartComponent }              from './pages/cart/cart.component';
import { CheckoutComponent }          from './pages/checkout/checkout.component';
import { OrderConfirmationComponent } from './pages/order-confirmation/order-confirmation.component';
import { MyAccountComponent }         from './pages/my-account/my-account.component';
import { WishlistComponent }          from './pages/wishlist/wishlist.component';
import { AboutComponent }             from './pages/about/about.component';
import { ContactComponent }           from './pages/contact/contact.component';
import { FaqComponent }               from './pages/faq/faq.component';
import { NotFoundComponent }          from './pages/not-found/not-found.component';

const routes: Routes = [
  { path: '',                       component: HomeComponent },
  { path: 'shop',                   component: ShopComponent },
  { path: 'product/:slug',          component: ProductDetailComponent },
  { path: 'cart',                   component: CartComponent },
  { path: 'checkout',               component: CheckoutComponent },
  { path: 'order-confirmation/:id', component: OrderConfirmationComponent },
  { path: 'my-account',             component: MyAccountComponent },
  { path: 'wishlist',               component: WishlistComponent },
  { path: 'about',                  component: AboutComponent },
  { path: 'contact',                component: ContactComponent },
  { path: 'faq',                    component: FaqComponent },
  { path: '**',                     component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
