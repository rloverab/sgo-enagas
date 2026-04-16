import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PhFichaTecnicaComponent } from '../gau/ph-ficha-tecnica/ph-ficha-tecnica.component';
import { MatButtonModule } from '@angular/material/button';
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
  constructor(private dialog: MatDialog) {}

  abrirDialogo() {
    this.dialog.open(PhFichaTecnicaComponent, {disableClose: true});
  }
}
