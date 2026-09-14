import { Component, ElementRef, inject, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { PhSolicitudTemplateComponent } from '../templates/ph-solicitud-template/ph-solicitud-template.component';
import { GauPH } from '../../../interfaces/gau-ph';
import { DialogData } from '../../../interfaces/dialog-data';
import { ProcessExtract } from '../../../interfaces/process_extract';
import { Step } from '../../../interfaces/step_v2';
import { ApiService } from '../../../services/api.service';
import { PdfGeneratorService } from '../../../services/pdf-generator.service';

@Component({
  selector: 'app-ph-solicitud-display',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatRadioModule,
    MatFormFieldModule,
    MatInputModule,
    PhSolicitudTemplateComponent],
  templateUrl: './ph-solicitud-display.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ph-solicitud-display.component.css',
})
export class PhSolicitudDisplayComponent {
  readonly dialogRef = inject(MatDialogRef<PhSolicitudDisplayComponent>)
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
  readonly processExtract: ProcessExtract = this.data.inputs?.["processExtract"]
  readonly currentStep: Step = this.data.inputs?.["currentStep"]
  readonly apiService: ApiService = inject(ApiService);
  private pdfService = inject(PdfGeneratorService);
  @ViewChild('documentContent') documentContent!: ElementRef<HTMLElement>;
  gauPh: GauPH = {}
  
  ngOnInit() {
    this.apiService.getActivity(this.processExtract._id!, ["_id", "solicitud"])
      .then(e => this.gauPh = e);
  }


  onDownloadPDF() {
    // const fecha = this.ficha().fecha?.replace(/\//g, '-') || 'sin-fecha';
    this.pdfService.downloadPDF(
      this.documentContent.nativeElement,
      `Solicitud-${this.gauPh._id?.toUpperCase()}`
    );
  }

  cancel(): void {
    this.dialogRef.close(undefined);
  }
}
