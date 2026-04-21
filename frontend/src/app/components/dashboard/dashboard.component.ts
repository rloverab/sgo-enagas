import { ChangeDetectionStrategy, Component, inject, ViewChild } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule, RouterOutlet } from "@angular/router";
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs';
import { AsyncPipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth/auth.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    RouterModule,
    RouterOutlet,
    AsyncPipe,
    MatIconModule,
    UpperCasePipe,
    TitleCasePipe
  ],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {  
  private readonly authService = inject(AuthService)
  protected user = toSignal(this.authService.user$)
  @ViewChild('sidenav') sidenav!: MatSidenav
  #breakpointObserver = inject(BreakpointObserver)
  isMobile$ = this.#breakpointObserver.observe([Breakpoints.Handset])
    .pipe(
      map(result => result.matches),
      shareReplay(1)
    );
  menuItems = [
    { label: 'Actividades', route: 'activities', deps: ["*"], icon:"checklist"},
    { label: 'Solicitud', route: 'gau-ph-solicitud', deps: ["dep:gau"], icon:"post_add"},
    { label: 'Usuario', route: 'user', deps: ["dep:us"], icon:"person_add"},
    // Agrega más aquí
  ];

  onLogout(): void {
    // Lógica de cierre de sesión (AuthService, redirección, etc.)
    this.authService.logout()
    window.location.reload();
    window.location.replace("/login");
    console.log('Cerrar sesión');

    // Ej: this.authService.logout(); this.router.navigate(['/login']);
  }
  
  // Llamado desde el botón de menú (móvil)
  toggleSidenav(): void {
    this.sidenav.toggle();
  }

  // Opcional: cerrar sidenav al navegar (en móvil)
  onLinkClick(): void {
    this.isMobile$.subscribe(isMobile => {
      if (isMobile) this.sidenav.close();
    });
  }
}
