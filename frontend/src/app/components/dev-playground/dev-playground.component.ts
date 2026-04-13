import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PhFichaTecnicaComponent } from '../gau/ph-ficha-tecnica/ph-ficha-tecnica.component';

@Component({
  selector: 'app-dev-playground',
  imports: [],
  templateUrl: './dev-playground.component.html',
  styleUrl: './dev-playground.component.css',
})
export class DevPlaygroundComponent {
  constructor(private dialog: MatDialog) {}

  abrirDialogo() {
    this.dialog.open(PhFichaTecnicaComponent, {});
  }
}
