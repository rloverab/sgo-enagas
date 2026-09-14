import { Component, ElementRef, inject, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { DialogData } from '../../../interfaces/dialog-data';
import { PdfGeneratorService } from '../../../services/pdf-generator.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FichaTecnicaTemplateComponent } from '../templates/ficha-tecnica-template/ficha-tecnica-template.component';
import { ProcessExtract } from '../../../interfaces/process_extract';
import { ApiService } from '../../../services/api.service';
import { GauPH } from '../../../interfaces/gau-ph';

@Component({
  selector: 'app-ph-ficha-tecnica-display',
  standalone:true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    FichaTecnicaTemplateComponent
  ],
  templateUrl: './ph-ficha-tecnica-display.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ph-ficha-tecnica-display.component.css',
})
export class PhFichaTecnicaDisplayComponent {
  private readonly dialogRef = inject(MatDialogRef<PhFichaTecnicaDisplayComponent>);
  private readonly apiService: ApiService = inject(ApiService);
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
  // private readonly processExtract: ProcessExtract = this.data.otherData["processExtract"]
  private readonly processExtract: ProcessExtract = this.data.inputs?.["processExtract"] as ProcessExtract
  @ViewChild('fichaContent') fichaContent!: ElementRef<HTMLElement>;
  // phTramos = Array(5).fill(0);
  gauPh: GauPH = {}  

  private pdfService = inject(PdfGeneratorService);

  async onDownloadPDF(): Promise<void> {
    // const fecha = this.ficha().fecha?.replace(/\//g, '-') || 'sin-fecha';
    this.pdfService.downloadPDF(
      this.fichaContent.nativeElement,
      `ficha-hermeticidad-`
    );
  }

  async onPrint(): Promise<void> {
    window.print();
  }

  ngOnInit() {
    let id = this.processExtract._id;

    if (id) {
      this.gauPh = this.apiService.getActivity(id)
      .then(e => {
        this.gauPh = e
      })
      
    }
  }

  save() {
    // let key = "";
    let record = { ...this.processExtract }

    // record["pruabaHermeticidad"] = this.form.getRawValue()

    this.apiService.updateActivity(record)
      .then(() => {
        this.confirm('main')
      })
      .catch(e => {
        console.error(e)
        // this.cancel()
      })

    // this.confirm('main')
  }

  confirm(text: string): void {
    this.dialogRef.close(text);
  }

  cancel(): void {
    this.dialogRef.close(undefined);
  }
}
