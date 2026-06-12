import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DialogData } from '../../../interfaces/dialog-data';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatListModule } from '@angular/material/list';
import { SharedOptionsService } from '../../../services/shared-options.service';
import { KeyValue } from '../../../models/key-value';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { LowerCasePipe, PercentPipe } from '@angular/common';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatTimepickerModule } from '@angular/material/timepicker';
import { ApiService } from '../../../services/api.service';
import { ProcessExtract } from '../../../interfaces/process_extract';
import { Step } from '../../../interfaces/step_v2';

interface ChecklistItem {
  codigo: string;
  label: string;
}

@Component({
  selector: 'app-ph-ficha-tecnica-form',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [
    ReactiveFormsModule,
    FormsModule,
    MatDialogModule,
    MatStepperModule,
    MatButtonModule,
    MatTabsModule,
    MatListModule,
    MatCheckboxModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule,
    PercentPipe,
    MatTimepickerModule,
    LowerCasePipe,
    MatTooltipModule
  ],
  templateUrl: './ph-ficha-tecnica-form.component.html',
  styleUrl: './ph-ficha-tecnica-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PhFichaTecnicaFormComponent {
  private readonly dialogRef = inject(MatDialogRef<PhFichaTecnicaFormComponent>);
  private readonly data: DialogData = inject(MAT_DIALOG_DATA);
  private readonly processExtract: ProcessExtract = this.data.inputs?.["processExtract"]
  private readonly currentStep: Step = this.data.inputs?.["currentStep"]
  private readonly apiService: ApiService = inject(ApiService);
  private readonly sharedOptions = inject(SharedOptionsService);
  readonly LABELS: string[] = ["Protocolo de seguridad", "Barrido de tubería", "Instalación de equipos", "Acondicionamiento"];  
  readonly EQUIPOS_SEGURIDAD: KeyValue[] = this.sharedOptions.EQUIPOS_SEGURIDAD;
  readonly HERRAMIENTAS: KeyValue[] = this.sharedOptions.HERRAMIENTAS;
  readonly PROTOCOLO_SEGURIDAD = this.sharedOptions.PROTOCOLO_SEGURIDAD;
  readonly labels: string[] = ["Lista de chequeo", "Prueba de hermeticidad", "Recomendación"];
  readonly phTramos: number[] = Array(4).fill(0)

  // Items de cada columna (con nombres completos)
  equiposItems: ChecklistItem[] = [
    { codigo: 'a', label: 'Reparar caseta de Regulación' },
    { codigo: 'b', label: 'Reemplazar caseta de Regulación' },
    { codigo: 'c', label: 'Reubicar Estación de Regulación Primaria' },
    { codigo: 'd', label: 'Reparar caseta del Centro de Medición y Regulación' },
    { codigo: 'e', label: 'Reemplazar caseta del Centro de Medición y Regulación' }
  ];

  mantenimientoItems: ChecklistItem[] = [
    { codigo: 'f1', label: 'Caseta' },
    { codigo: 'f2', label: 'Reemplazar conexiones' },
    { codigo: 'f3', label: 'Identificación punto de entrega' },
    { codigo: 'f4', label: 'Múltiple de servicio' },
    { codigo: 'f5', label: 'Reemplazar válvula paso Centro de Medición y Regulación' },
    { codigo: 'f6', label: 'Reemplazar conexiones indebidas' }
  ];

  ubicacionesLineas: string[] = [
    'Canalización principal',
    'Derivación',
    'Líneas internas',
    'Ascendente'
  ];

  faTramos = new FormArray<any>([])
  lstEquiposSeguridad = new FormControl([]);
  lstHerramientas = new FormControl([]);
  fcArregloMecanico = new FormControl(false);
  fgEquiposSeguridad: FormGroup<any> = new FormGroup<any>({})
  fgHerramientas: FormGroup<any> = new FormGroup<any>({})

  listaChequeo = new FormGroup({
    equiposSeguridad: this.lstEquiposSeguridad,
    herramientas: this.lstHerramientas,
  })

  pruebaHermeticidad = new FormGroup({
    protocoloArregloMecanico: this.fcArregloMecanico,
    tramos: this.faTramos
  })



  form = new FormGroup({
    listaChequeo: this.listaChequeo,
    pruebaHermeticidad: this.pruebaHermeticidad
  })



  private createHerramientas() {
    return this.createFormGroup(this.HERRAMIENTAS)
  }

  private createEquiposSeguridad() {
    return this.createFormGroup(this.EQUIPOS_SEGURIDAD)
  }

  private createFormGroup(items: KeyValue[]) {
    const record: Record<string, FormControl> = {}

    items.forEach(e => {
      record[e.key] = new FormControl(false)
    })

    return new FormGroup<any>(record)
  }

  private createFormGroupTramo() {
    const record: Record<string, FormControl> = {}

    record["protocoloTramo"] = new FormControl([])
    record["descripcion"] = new FormControl("")
    record["especificaciones"] = new FormControl("")

    for (let i = 0; i < 4; i++) {
      const fcP = new FormControl(null, [Validators.min(0.0), Validators.max(1000.0)]);
      const fcT = new FormControl(null);
      const fcV = new FormControl(i > 1 ? null : 0.0);

      fcP.valueChanges.subscribe(value => {
        const parent = fcP.parent
        const base = parent?.get('p1')?.value
        const resultado = parent?.get("resultado")
        let count = 0

        for (let i = 2; i < this.phTramos.length; ++i) {
          const v = parent?.get("v" + i)
          const p = parent?.get("p" + i)?.value
          let variation = p != null ? (p - base) / base : null

          v?.setValue(variation)

          if (variation != null) {
            count++
          }
        }

        if (count === this.phTramos.length - 2) {
          resultado?.setValue("APROBADO")

          for (let j = 2; j < this.phTramos.length; j++) {
            const v = parent?.get('v' + j)?.value

            if (v != null) {
              if (v <= -0.01) {
                resultado?.setValue("REPROBADO");
                break;
              } else if (v > 0.0) {
                resultado?.setValue("");
                break;
              }
              // resultado?.setValue("");
            }
          }
        } else {
          resultado?.setValue("")
        }
      })

      record["p" + i] = fcP;
      record["t" + i] = fcT;
      if (i > 1) {
        record["v" + i] = fcV;
      }
    }

    record["resultado"] = new FormControl("");
    record["observacionesEquiposRegulacion"] = new FormControl([]);
    record["observacionesMantenimiento"] = new FormControl([]);
    record["observacionesReemplazarLst"] = new FormControl([]);
    record["observacionesReubicarLstT"] = new FormControl([]);
    record["observacionesAplicarPhLst"] = new FormControl([]);

    return new FormGroup<any>(record);
  }

  addTramo(): void {
    // this.faTramos.push(this.createTramo());
    let tramo = this.createFormGroupTramo()
    this.faTramos.push(tramo);
  }

  removeTramo(index: number): void {
    if (this.faTramos.length > 1) {
      this.faTramos.removeAt(index);
    }
  }

  getTramoValue(i: number, j: number) {
    return this.faTramos.at(i)?.get("v" + j)?.value;
  }

  isReadingsComplete(i: number) {
    for (let j = 0; j < this.phTramos.length; j++) {
      const p = this.faTramos.at(i).get('p' + j)?.value

      if (p === null) {
        return false;
      }
    }

    return true;
  }

  getResultado(i: number) {
    return this.faTramos.at(i).get('resultado')?.value
  }

  pendingReadings(i: number) {
    let count = 0;

    for (let j = 2; j < this.phTramos.length; j++) {
      const v = this.faTramos.at(i).get('v' + j)?.value
      if (v == null) {
        count++
      }
    }

    return count
  }

  ngOnInit() {
    this.fgEquiposSeguridad = this.createEquiposSeguridad()
    this.fgHerramientas = this.createHerramientas()
    this.addTramo()

  }

  // onSubmit() {
  //   // console.log(this.fgEquiposSeguridad.value)
  //   // console.log(this.fgHerramientas.value)
  //   // console.log(this.fcArregloMecanico.value)
  //   // console.log(this.faTramos.value)
  //   console.log(this.form.getRawValue())
  // }

  save() {
    let key = "";
    let record = { ...this.processExtract }

    record["pruebaHermeticidad"] = this.form.getRawValue()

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
