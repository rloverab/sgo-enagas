import { Component, Input, OnInit } from '@angular/core';
import { GauPH } from '../../../../interfaces/gau-ph';
import { DatePipe, LowerCasePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-ph-solicitud-template',
  imports: [
    UpperCasePipe,
    DatePipe,
    LowerCasePipe
],
  templateUrl: './ph-solicitud-template.component.html',
  styleUrl: './ph-solicitud-template.component.css'
})
export class PhSolicitudTemplateComponent implements OnInit{
  // data = input.required<GauPH>();
  @Input() data: any;

  ngOnInit(){
    console.log(this.data)
  }
}
