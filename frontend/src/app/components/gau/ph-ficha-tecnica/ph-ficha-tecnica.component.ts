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

@Component({
  selector: 'app-ph-ficha-tecnica',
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
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule,
    PercentPipe,
    MatIconModule,
    MatTimepickerModule,
    LowerCasePipe
  ],
  templateUrl: './ph-ficha-tecnica.component.html',
  styleUrl: './ph-ficha-tecnica.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PhFichaTecnicaComponent {
  private readonly dialogRef = inject(MatDialogRef<PhFichaTecnicaComponent>);
  private readonly data: DialogData = inject(MAT_DIALOG_DATA);
  private readonly sharedOptions = inject(SharedOptionsService);
  readonly LABELS: string[] = ["Protocolo de seguridad", "Barrido de tubería", "Instalación de equipos", "Acondicionamiento"];
  readonly PROTOCOLO_SEGURIDAD = this.sharedOptions.PROTOCOLO_SEGURIDAD;
  readonly EQUIPOS_SEGURIDAD: KeyValue[] = this.sharedOptions.EQUIPOS_SEGURIDAD;
  readonly HERRAMIENTAS: KeyValue[] = this.sharedOptions.HERRAMIENTAS;
  readonly labels: string[] = ["Lista de chequeo", "Prueba de hermeticidad", "Recomendación"];
  readonly phTramos: number[] = Array(4).fill(0)

  faTramos = new FormArray<any>([])
  lstEquiposSeguridad = new FormControl([]);
  lstHerramientas = new FormControl([]);
  fcArregloMecanico = new FormControl(false);
  fgEquiposSeguridad: FormGroup<any> = new FormGroup<any>({})
  fgHerramientas: FormGroup<any> = new FormGroup<any>({})


  // get tramos(): FormArray {
  //   return this.form.get('tramos') as FormArray;
  // }

  private createHerramientas() {
    return this.createFormGroup(this.HERRAMIENTAS)
  }

  private createEquiposSeguridad() {
    return this.createFormGroup(this.EQUIPOS_SEGURIDAD)
  }

  private createTramo(): FormGroup {
    return this.createFormGroup(this.PROTOCOLO_SEGURIDAD)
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

    this.PROTOCOLO_SEGURIDAD.forEach(e => {
      record[e.key] = new FormControl(false)
    })

    record["descripcion"] = new FormControl("")
    record["especificaciones"] = new FormControl("")

    for (let i = 0; i < 4; i++) {
      const fcP = new FormControl(null, [Validators.min(0.0), Validators.max(1000.0)]);
      const fcT = new FormControl(null);
      const fcV = new FormControl(i > 1 ? null : 0.0);

      fcP.valueChanges.subscribe(value => {
        const parent = fcP.parent
        const base = parent?.get('p1')?.value

        for (let i = 2; i < 4; ++i) {
          const v = parent?.get("v"+i)
          const p = parent?.get("p"+i)?.value

          v?.setValue(p ? (p-base)/base : null)
        }
      })

      record["p" + i] = fcP;
      record["t" + i] = fcT;
      record["v" + i] = fcV;
    }

    return new FormGroup<any>(record)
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

  isreadingComplete(i: number){
    for (let i = 0; )
    tramo = this.faTramos.at(i).get()
  }

  ngOnInit() {
    this.fgEquiposSeguridad = this.createEquiposSeguridad()
    this.fgHerramientas = this.createHerramientas()
    this.addTramo()

  }  

  onSubmit() {
    console.log(this.fgEquiposSeguridad.value)
    console.log(this.fgHerramientas.value)
    console.log(this.fcArregloMecanico.value)
    console.log(this.faTramos.value)

  }
}
