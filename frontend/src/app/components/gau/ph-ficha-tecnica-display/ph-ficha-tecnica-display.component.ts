import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { DialogData } from '../../../interfaces/dialog-data';
import { PdfGeneratorService } from '../../../services/pdf-generator.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-ph-ficha-tecnica-display',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './ph-ficha-tecnica-display.component.html',
  styleUrl: './ph-ficha-tecnica-display.component.css',
})
export class PhFichaTecnicaDisplayComponent {
  private readonly dialogRef = inject(MatDialogRef<PhFichaTecnicaDisplayComponent>);
  private readonly data: DialogData = inject(MAT_DIALOG_DATA);
  @ViewChild('fichaContent') fichaContent!: ElementRef<HTMLElement>;
  phTramos = Array(5).fill(0);

  private pdfService = inject(PdfGeneratorService);

  async onDownloadPDF(): Promise<void> {
    // const fecha = this.ficha().fecha?.replace(/\//g, '-') || 'sin-fecha';
    this.pdfService.downloadPDF(
      this.fichaContent.nativeElement,
      // `ficha-hermeticidad-${fecha}`
      `ficha-hermeticidad-`
    );
  }

  async onPrint(): Promise<void> {
    window.print();
  }

}
