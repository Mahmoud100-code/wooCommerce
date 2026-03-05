import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Shared Components
import { HeaderComponent }      from './shared/header/header.component';
import { FooterComponent }      from './shared/footer/footer.component';
import { ProductCardComponent } from './shared/product-card/product-card.component';

// Page Components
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

@NgModule({
  declarations: [
    AppComponent,
    // Shared
    HeaderComponent,
    FooterComponent,
    ProductCardComponent,
    // Pages
    HomeComponent,
    ShopComponent,
    ProductDetailComponent,
    CartComponent,
    CheckoutComponent,
    OrderConfirmationComponent,
    MyAccountComponent,
    WishlistComponent,
    AboutComponent,
    ContactComponent,
    FaqComponent,
    NotFoundComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
