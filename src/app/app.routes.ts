import { Routes } from '@angular/router';
import { ClientList } from './components/client-list/client-list';
import { ProductList } from './components/product-list/product-list';
import { InvoiceList } from './components/invoice-list/invoice-list';
import { LoginComponent } from './auth/login/login';

export const routes: Routes = [
  { path: 'clients', component: ClientList },
  { path: 'products', component: ProductList },
  { path: 'invoices', component: InvoiceList },
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
];
