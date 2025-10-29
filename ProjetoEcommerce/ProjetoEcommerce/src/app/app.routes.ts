import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Contact } from './pages/contact/contact';
import { Cart } from './pages/cart/cart';

export const routes: Routes = [
    { path: 'home', component: Home},
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    { path: 'products', component: Products},
    { path: 'contact', component: Contact},
    { path: 'cart', component: Cart},
    {path: '**', redirectTo: 'home', pathMatch: 'full'},

];
