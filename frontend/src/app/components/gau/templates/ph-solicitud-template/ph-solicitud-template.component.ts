import { Component, input } from '@angular/core';
import { GauPH } from '../../../../interfaces/gau-ph';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-ph-solicitud-template',
  imports: [
    UpperCasePipe,
    DatePipe
  ],
  templateUrl: './ph-solicitud-template.component.html',
  styleUrl: './ph-solicitud-template.component.css',
})
export class PhSolicitudTemplateComponent {
  data = input.required<GauPH>();
}
