import { Component, ElementRef, inject, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogModule } from "@angular/material/dialog";
import { MatIconModule } from "@angular/material/icon";
import { PhOrdenSalidaTemplateComponent } from "../templates/ph-orden-salida-template/ph-orden-salida-template.component";
import { MatButtonModule } from '@angular/material/button';
import { PdfGeneratorService } from '../../../services/pdf-generator.service';

@Component({
  selector: 'app-ph-orden-salida-display',
  imports: [
    MatDialogModule,
    MatIconModule,
    PhOrdenSalidaTemplateComponent,
    MatButtonModule
  ],
  templateUrl: './ph-orden-salida-display.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ph-orden-salida-display.component.css',
})
export class PhOrdenSalidaDisplayComponent {
@ViewChild('content') fichaContent!: ElementRef<HTMLElement>;
  private pdfService = inject(PdfGeneratorService);

  async onDownloadPDF(): Promise<void> {
    // const fecha = this.ficha().fecha?.replace(/\//g, '-') || 'sin-fecha';
    this.pdfService.downloadPDF(
      this.fichaContent.nativeElement,
      `orden-salida-`
    );
  }
}
