import { Component } from '@angular/core';
import { MatDialogModule } from "@angular/material/dialog";
import { MatIconModule } from "@angular/material/icon";
import { PhOrdenSalidaTemplateComponent } from "../templates/ph-orden-salida-template/ph-orden-salida-template.component";
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-ph-orden-salida-display',
  imports: [
    MatDialogModule,
    MatIconModule,
    PhOrdenSalidaTemplateComponent,
    MatButtonModule
],
  templateUrl: './ph-orden-salida-display.component.html',
  styleUrl: './ph-orden-salida-display.component.css',
})
export class PhOrdenSalidaDisplayComponent {

  onDownloadPDF() {

  }

}
