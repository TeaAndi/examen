import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'usuarios',
    loadComponent: () => import('./usuarios/usuarios.page').then((m) => m.UsuariosPage),
  },
  {
    path: 'usuario-detalle',
    loadComponent: () => import('./usuario-detalle/usuario-detalle.page').then((m) => m.UsuarioDetallePage),
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'usuarios',
    pathMatch: 'full',
  },
];
