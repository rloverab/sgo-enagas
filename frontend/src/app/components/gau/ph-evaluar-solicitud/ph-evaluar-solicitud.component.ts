import { Component, ElementRef, inject, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { GauPH, Solicitud } from '../../../interfaces/gau-ph';
import { PhSolicitudTemplateComponent } from '../templates/ph-solicitud-template/ph-solicitud-template.component';
import { DialogData } from '../../../interfaces/dialog-data';
import { ProcessExtract } from '../../../interfaces/process_extract';
import { Step } from '../../../interfaces/step_v2';
import { ApiService } from '../../../services/api.service';
import { MatIconModule } from '@angular/material/icon';
import { PdfGeneratorService } from '../../../services/pdf-generator.service';
import { MatRadioModule } from '@angular/material/radio';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-ph-evaluar-solicitud',
  imports: [
    ReactiveFormsModule,
    // FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatRadioModule,
    MatFormFieldModule,
    MatInputModule,
    PhSolicitudTemplateComponent
  ],
  templateUrl: './ph-evaluar-solicitud.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ph-evaluar-solicitud.component.css',
})
export class PhEvaluarSolicitudComponent {
  // readonly dialogRef = inject(MatDialogRef<PhSolicitudTemplateComponent>)
  readonly dialogRef = inject(MatDialogRef<PhEvaluarSolicitudComponent>)
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
  readonly processExtract: ProcessExtract = this.data.inputs?.["processExtract"] as ProcessExtract
  readonly currentStep: Step = this.data.inputs?.["currentStep"] as Step
  readonly apiService: ApiService = inject(ApiService);
  private pdfService = inject(PdfGeneratorService);
  @ViewChild('documentContent') documentContent!: ElementRef<HTMLElement>;
  gauPh: GauPH = {}

  form = new FormGroup({
    seleccion: new FormControl(null, [Validators.required]),
    motivo: new FormControl({ value: "", disabled: true }, [Validators.required])
  })


  ngOnInit() {
    this.form.get("seleccion")?.valueChanges.subscribe(valor => {
      const motivo = this.form.get("motivo");

      if (valor == 'alt2') {
        motivo?.enable();
      } else {
        motivo?.disable();
        motivo?.reset();
      }
    });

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

  onSubmit() {
    const seleccion = this.form.get("seleccion")?.value
    let record: Record<string, any> = {}
    
    if (seleccion) {
      let solicitud: Record<string, any> = { ...this.gauPh.solicitud }
      record["solicitud"] = solicitud

      this.apiService.getServerTime()
        .then(dt => {
          const fechaEvaluacion = dt
          const motivoRechazo = this.form.get("motivo")?.value          
          let solicitud: Record<string, any> = { ...this.gauPh.solicitud, fechaEvaluacion }

          if (seleccion == "alt1") {
            solicitud["solicitudAprobada"] = true
          }else{
            solicitud["solicitudAprobada"] = false
            solicitud["motivoRechazo"] = motivoRechazo
          }
          
          record = { ...this.processExtract, solicitud }
          this.apiService.updateActivity(record)
            .then(() => {
              this.confirm(seleccion)
            })
            .catch(e => {
              console.error(e)
              this.cancel()
            })
        })
        .catch(e => console.error(e))
    }
  }

  confirm(text: string): void {
    this.dialogRef.close(text);
  }

  cancel(): void {
    this.dialogRef.close(undefined);
  }
}
