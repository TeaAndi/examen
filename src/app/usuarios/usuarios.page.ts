import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonSpinner,
  IonButton,
} from '@ionic/angular/standalone';
import { UsuariosService, Usuario } from '../services/usuarios.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-usuarios',
  templateUrl: 'usuarios.page.html',
  styleUrls: ['usuarios.page.scss'],
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonSpinner, IonButton],
})
export class UsuariosPage {
  users$ = this.usuariosService.users$;
  loading$ = this.usuariosService.loading$;
  error$ = this.usuariosService.error$;

  constructor(public usuariosService: UsuariosService, private router: Router) {
    this.usuariosService.loadUsers();
  }

  openDetalle(user: Usuario) {
    this.router.navigate(['usuario-detalle'], { state: { user } });
  }
}
