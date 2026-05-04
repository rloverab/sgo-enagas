import { Component, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { GauPH } from '../../../interfaces/gau-ph';
import { PhSolicitudTemplateComponent } from '../templates/ph-solicitud-template/ph-solicitud-template.component';
import { DialogData } from '../../../interfaces/dialog-data';
import { ProcessExtract } from '../../../interfaces/process_extract';
import { Step } from '../../../interfaces/step_v2';
import { ApiService } from '../../../services/api.service';
import { MatIconModule } from '@angular/material/icon';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-ph-evaluar-solicitud',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    PhSolicitudTemplateComponent
],
  templateUrl: './ph-evaluar-solicitud.component.html',
  styleUrl: './ph-evaluar-solicitud.component.css',
})
export class PhEvaluarSolicitudComponent {
  readonly dialogRef = inject(MatDialogRef<PhSolicitudTemplateComponent>)
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
  // readonly processExtract: ProcessExtract = this.data.otherData.processExtract
  // readonly currentStep: Step = this.data.otherData.currentStep
  readonly apiService: ApiService = inject(ApiService);  
  gauPh: GauPH = {} 

  ngOnInit(){
    this.apiService.getActivity("gau-ph-2026-04-001",["_id", "solicitud"])
    .then(e => this.gauPh = e)
  }
  

  onDownloadPDF() {
    console.log(this.gauPh)
  }
}
