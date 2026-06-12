import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { PdfGeneratorService } from '../../../services/pdf-generator.service';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from "@angular/material/dialog";
import { NgComponentOutlet } from '@angular/common';
import { DialogData } from '../../../interfaces/dialog-data';
import { ApiService } from '../../../services/api.service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

// Interfaz para tipar los datos que recibe el diálogo
export interface PdfDialogData {
  component: any; // La clase del componente a renderizar (ej: PhOrdenSalidaTemplateComponent)
  inputs?: Record<string, any>; // Los datos (@Input) que necesita ese componente
}

@Component({
  selector: 'app-universal-document-display',
  standalone: true,
  imports: [MatDialogModule, NgComponentOutlet, MatIconModule, MatButtonModule],
  templateUrl: './universal-document-display.component.html',
  styleUrl: './universal-document-display.component.css',
})
export class UniversalDocumentDisplayComponent implements OnInit{
  // private readonly dialogRef = inject(MatDialogRef<UniversalDocumentDisplayComponent>);
  // private readonly apiService: ApiService = inject(ApiService);
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
  componentToRender: any;
  componentInputs?: Record<string, any>;
  private pdfService = inject(PdfGeneratorService);
  @ViewChild('content') element!: ElementRef<HTMLElement>;

  ngOnInit(){
    this.componentToRender = this.data.component;
    this.componentInputs = this.data.inputs || {};
  }

  async onDownloadPDF() {
    if (this.element) {
      console.log('Generando PDF del elemento:', this.element);
      this.pdfService.downloadPDF(        
        this.element.nativeElement,
        `file-`
      );
    }else{
      console.error('No se encontró el elemento #pdf-content-wrapper');
    }

  }
}
