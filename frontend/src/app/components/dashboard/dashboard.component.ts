import { Component } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule, RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-dashboard',
  imports: [
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    RouterModule,
    RouterOutlet
],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  menuItems = [
    { label: 'Actividades', route: 'activities' },
    { label: 'Solicitud', route: 'gau-ph-solicitud' },
    // Agrega más aquí
  ];

  onLogout(): void {
    // Lógica de cierre de sesión (AuthService, redirección, etc.)
    console.log('Cerrar sesión');
    // Ej: this.authService.logout(); this.router.navigate(['/login']);
  }
}
