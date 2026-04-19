import { Injectable } from '@angular/core';
import html2pdf from 'html2pdf.js';

@Injectable({
  providedIn: 'root',
})
export class PdfGeneratorService {
  // ✅ SOLUCIÓN: 'as const' fuerza a TS a inferir tuplas exactas 
  // en lugar de arrays genéricos, resolviendo el error de 'margin'.
  private readonly baseOptions = {
    // margin: [10, 10, 10, 10] as [number, number, number, number],
    margin: [0, 0, 0, 0] as [number, number, number, number],
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, letterRendering: true },
    jsPDF: { unit: 'mm', format: 'letter', orientation: 'portrait' },
    pagebreak: {
      mode: ['css', 'legacy'],
      before: '.page-break-before',
      after: '.page-break-after',
      // ✅ Añadido .bloque-tabla
      avoid: ['img', 'h1', 'h2', 'h3', 'th', 'table', 'tr', '.bloque-tabla']
    }
    // pagebreak: {
    //   mode: ['css', 'legacy'],
    //   before: '.page-break-before',
    //   after: '.page-break-after',
    //   avoid: 'img, h1, h2, h3, th' // Evita cortar imágenes y títulos, no bloques grandes
    // }
    // pagebreak: { 
    //   mode: ['avoid-all', 'css', 'legacy'],
    //   before: '.page-break-before',
    //   after: '.page-break-after',
    //   avoid: '.page-break-avoid'
    // }
  } as const;

  // Genera y descarga el PDF
  downloadPDF(element: HTMLElement, filename: string): void {
    const options = {
      ...this.baseOptions,
      filename: `${filename}.pdf`
    };

    // save() inicia la descarga. No retorna Promise en todas las versiones,
    // por lo que es mejor no usar await aquí para evitar falsas expectativas de sincronía.
    html2pdf().set(options).from(element).save();
  }

  // Genera el PDF y lo abre en una pestaña nueva (Vista Previa)
  async previewPDF(element: HTMLElement, filename: string): Promise<void> {
    const options = {
      ...this.baseOptions,
      filename: `${filename}.pdf`
    };

    // outputPdf SÍ retorna una Promesa con el Blob
    const blob = await html2pdf()
      .set(options)
      .from(element)
      .outputPdf('blob');

    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  }
}
