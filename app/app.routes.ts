import { Routes } from '@angular/router';
import { HeladosComponent } from './components/helados/helados';
import { CategoriasComponent } from './components/categorias/categorias';
import { ClientesComponent } from './components/clientes/clientes';
import { VentasComponent } from './components/ventas/ventas';
import { EmpleadosComponent } from './components/empleados/empleados';

export const routes: Routes = [
  { path: 'helados', component: HeladosComponent },
  { path: 'categorias', component: CategoriasComponent },
  { path: 'clientes', component: ClientesComponent },
  { path: 'ventas', component: VentasComponent },
  { path: 'empleados', component: EmpleadosComponent },
  { path: '', redirectTo: 'helados', pathMatch: 'full' }
];
