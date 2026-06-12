import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ph-orden-salida-template',
  imports: [],
  templateUrl: './ph-orden-salida-template.component.html',
  styleUrl: './ph-orden-salida-template.component.css',
})
export class PhOrdenSalidaTemplateComponent {
  isDualColumn = false
  @Input() data: any;
}
