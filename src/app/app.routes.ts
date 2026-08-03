import { Routes } from '@angular/router';
import { StoreComponent } from './features/store/store.component';
import { ProductDetailComponent } from './features/store/components/product-detail/product-detail.component';
import { CartPageComponent } from './features/cart/cart-page.component';
import { CheckoutPageComponent } from './features/checkout/checkout-page.component';
import { OrdersComponent } from './features/orders/orders.component';
import { WishlistComponent } from './features/wishlist/wishlist.component';
import { TrackOrderComponent } from './features/orders/track-order.component';
import { LoginComponent } from './features/auth/login.component';
import { AdminDashboardComponent } from './features/admin/admin-dashboard.component';
import { adminGuard } from './core/services/admin.guard';

export const routes: Routes = [
  { path: '', component: StoreComponent, pathMatch: 'full' },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'details/:id', component: ProductDetailComponent },
  { path: 'cart', component: CartPageComponent },
  { path: 'checkout', component: CheckoutPageComponent },
  { path: 'wishlist', component: WishlistComponent },
  { path: 'track-order', component: TrackOrderComponent },
  { path: 'orders', component: OrdersComponent },
  { path: 'login', component: LoginComponent },
  { path: 'admin', component: AdminDashboardComponent, canActivate: [adminGuard] },
  { path: '**', redirectTo: '' }
];
