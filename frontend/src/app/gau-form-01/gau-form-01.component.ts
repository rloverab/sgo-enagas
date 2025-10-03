import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatStepperModule } from '@angular/material/stepper';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';
import { Municipio } from '../models/municipio';
import { Parroquia } from '../models/parroquia';
import { GauFormOptions01 } from '../models/gau-form-options-01';
import { Estado } from '../models/estado';
import { MatOptionModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-gau-form-01',
  imports: [
    MatDividerModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatStepperModule,
    ReactiveFormsModule,
    MatOptionModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './gau-form-01.component.html',
  styleUrl: './gau-form-01.component.css'
})
export class GauForm01Component {
  private apiService: ApiService = inject(ApiService);
  private router: Router = inject(Router)

  datosCargados: Boolean = false;
  formOptions: GauFormOptions01 | undefined;
  municipios: Municipio[] | undefined;
  parroquias: Parroquia[] | undefined;

  formStep01 = new FormGroup({
    lugarEstado: new FormControl(null, [Validators.required]),
    lugarMunicipio: new FormControl({ value: null, disabled: true }, [Validators.required]),
    lugarParroquia: new FormControl({ value: null, disabled: true }, [Validators.required]),
    lugarDireccion: new FormControl(null, [Validators.required])
  })
  formStep02 = new FormGroup({
    protectCasco: new FormControl(null, [Validators.required]),
    protectGuantes: new FormControl(null, [Validators.required]),
    protectGafas: new FormControl(null, [Validators.required]),
    protectCalzado: new FormControl(null, [Validators.required])
  })
  formStep03 = new FormGroup({
    equipCompresor: new FormControl(null, [Validators.required]),
    equipManguera: new FormControl(null, [Validators.required]),
    equipConexiones: new FormControl(null, [Validators.required]),
    equipHerramientas: new FormControl(null, [Validators.required]),
    equipDetectorFugas: new FormControl(null, [Validators.required]),
    equipArregloMecanico: new FormControl(null, [Validators.required]),
    equipCronometro: new FormControl(null, [Validators.required]),
    equipTapon: new FormControl(null, [Validators.required]),
    equipJabon: new FormControl(null, [Validators.required]),
    equipEsponja: new FormControl(null, [Validators.required])
  })
  formStep04 = new FormGroup({
    protocolos: new FormArray([])
  })
  formStep05 = new FormGroup({
    tramosPruebaHermeticidad: new FormArray([])
  })

  form: FormGroup = new FormGroup({})

  ngOnInit() {
    this.apiService.getGauFormOptions01().then(data => {
      this.formOptions = data
      this.form = new FormGroup({
        formStep01: this.formStep01
      })      
      this.datosCargados = true
    }).catch(error => {
      console.error(error)
    })
  }

  addTramoProtocolo() {
    let protocolos = this.formStep04.get("protocolos") as FormArray

    protocolos.push(new FormGroup({
      seguridad: new FormControl(null, [Validators.required]),
      instalacion: new FormControl(null, [Validators.required]),
      acondicionamiento: new FormControl(null, [Validators.required]),
      barrido: new FormControl(null, [Validators.required]),
      prueba: new FormControl(null, [Validators.required])
    }))
  }

  addTramoPrueba() {
    let tramosPruebaHermeticidad = this.formStep05.get("tramosPruebaHermeticidad") as FormArray

    tramosPruebaHermeticidad.push(new FormGroup({
      descripcion: new FormControl(null, [Validators.required]),
      especificaciones: new FormControl(null, [Validators.required]),
      t0: new FormControl(null, [Validators.required]),
      p0: new FormControl(null, [Validators.required]),
      t1: new FormControl(null, [Validators.required]),
      p1: new FormControl(null, [Validators.required]),
      t2: new FormControl(null, [Validators.required]),
      p2: new FormControl(null, [Validators.required]),
      t3: new FormControl(null, [Validators.required]),
      p3: new FormControl(null, [Validators.required]),
      porcentaje: new FormControl(null, [Validators.required]),
      resultado: new FormControl(null, [Validators.required])
    }))
  }

  submitFormStep01() {

  }

  onSelectionChangeEstado() {
    let nombreEstado: string | null = this.formStep01.get('lugarEstado')?.value as string | null
    let estado: Estado = this.formOptions?.estados.find(e => e.nombre == nombreEstado && nombreEstado != null) as Estado

    if (estado != undefined) {
      this.municipios = estado.municipios
      this.formStep01.get('lugarMunicipio')?.enable()
    } else {
      this.municipios = []
      this.formStep01.get('lugarMunicipio')?.disable()
    }

    this.formStep01.get('lugarMunicipio')?.setValue(null)
  }

  onSelectionChangeMunicipio() {
    let nombreEstado: string | null = this.formStep01.get('lugarEstado')?.value as string | null;

    if (nombreEstado) {
      let estado: Estado = this.formOptions?.estados.find(e => e.nombre == nombreEstado) as Estado;

      if (estado) {
        let nombreMunicipio: string | null = this.formStep01.get('lugarMunicipio')?.value as string | null;

        if (nombreMunicipio) {
          let municipio: Municipio = estado.municipios.find(e => e.nombre == nombreMunicipio) as Municipio;

          if (municipio) {
            this.parroquias = municipio.parroquias
            this.formStep01.get('lugarParroquia')?.enable()
            this.formStep01.get('lugarParroquia')?.setValue(null)
            return
          }
        }
      }
    }

    this.parroquias = []
    this.formStep01.get('lugarParroquia')?.disable()
    this.formStep01.get('lugarParroquia')?.setValue(null)
  }
}
