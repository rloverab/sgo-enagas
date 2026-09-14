import { Component, inject, input, ChangeDetectionStrategy } from '@angular/core';
import { GauPH } from '../../../../interfaces/gau-ph';
import { DatePipe, DecimalPipe, PercentPipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { SharedOptionsService } from '../../../../services/shared-options.service';
import { KeyValue } from '../../../../models/key-value';

@Component({
  selector: 'app-ficha-tecnica-template',
  imports: [
    UpperCasePipe,
    DatePipe,
    DecimalPipe,
    PercentPipe,
    TitleCasePipe
  ],
  templateUrl: './ficha-tecnica-template.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ficha-tecnica-template.component.css',
})
export class FichaTecnicaTemplateComponent {
  private readonly sharedOptions = inject(SharedOptionsService);
  readonly EQUIPOS_SEGURIDAD: KeyValue[] = this.sharedOptions.EQUIPOS_SEGURIDAD;
  readonly HERRAMIENTAS: KeyValue[] = this.sharedOptions.HERRAMIENTAS;
  readonly PROTOCOLO_SEGURIDAD = this.sharedOptions.PROTOCOLO_SEGURIDAD;
  readonly mitad = Math.floor(this.HERRAMIENTAS.length / 2)
  readonly HERRAMIENTAS1 = this.HERRAMIENTAS.slice(0, this.mitad)
  readonly HERRAMIENTAS2 = this.HERRAMIENTAS.slice(this.mitad)

  // phTramos = Array(5).fill(0);
  data = input.required<GauPH>();
  now = new Date()
  equiposSeguridad: string[] = []

  isChecked(value: string, values:string[]){
    if (values) {
      return values.includes(value)
    }
    return false        
  }

  ngOnInit(){   
    
  }
}
