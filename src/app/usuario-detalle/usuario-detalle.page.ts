import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular/standalone';
import { Router, ActivatedRoute } from '@angular/router';
import { UsuariosService } from '../services/usuarios.service';

@Component({
  selector: 'app-usuario-detalle',
  templateUrl: 'usuario-detalle.page.html',
  styleUrls: ['usuario-detalle.page.scss'],
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButton],
})
export class UsuarioDetallePage {
  user: any = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private usuariosService: UsuariosService
  ) {
    // Try to read navigation state first
    const navState = history.state && history.state.user ? history.state.user : null;
    if (navState) {
      this.user = navState;
      return;
    }

    // Fallback: try to read an `id` from queryParams and load user from service
    this.route.queryParams.subscribe((params) => {
      const id = params['id'];
      if (id) {
        // ensure users are loaded
        this.usuariosService.loadUsers();
        this.usuariosService.users$.subscribe((users) => {
          if (users && users.length) {
            this.user = users.find((u) => String(u.id) === String(id)) || null;
          }
        });
      }
    });
  }

  goBack() {
    this.router.navigate(['usuarios']);
  }
}
