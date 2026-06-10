import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PhFichaTecnicaFormComponent } from '../gau/ph-ficha-tecnica-form/ph-ficha-tecnica-form.component';
import { MatButtonModule } from '@angular/material/button';
import { PhFichaTecnicaDisplayComponent } from '../gau/ph-ficha-tecnica-display/ph-ficha-tecnica-display.component';
import { PhEvaluarSolicitudComponent } from '../gau/ph-evaluar-solicitud/ph-evaluar-solicitud.component';
import { PhOrdenSalidaDisplayComponent } from '../gau/ph-orden-salida-display/ph-orden-salida-display.component';
// import { MatAnchor } from "@angular/material/button";

@Component({
  selector: 'app-dev-playground',
  imports: [
    // MatAnchor,
    MatButtonModule
  ],
  templateUrl: './dev-playground.component.html',
  styleUrl: './dev-playground.component.css',
})
export class DevPlaygroundComponent {
  constructor(private dialog: MatDialog) { }

  abrirDialogo(i: number) {
    switch (i) {
      case 1:
        this.dialog.open(PhFichaTecnicaFormComponent, { disableClose: true });
        break;
      case 2:
        this.dialog.open(PhFichaTecnicaDisplayComponent, { disableClose: true });
        break;
      case 3:
        this.dialog.open(PhEvaluarSolicitudComponent, { disableClose: true });
        break;
      case 4:
        this.dialog.open(PhOrdenSalidaDisplayComponent, { disableClose: true });
        break;
    }

  }
}
