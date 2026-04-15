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
import { FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { Item } from '../../../interfaces/item';

@Component({
  selector: 'app-ph-ficha-tecnica',
  standalone: true,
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
    MatChipsModule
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
  readonly equiposSeguridad: Item[] = this.sharedOptions.equiposSeguridad;
  readonly herramientas: KeyValue[] = this.sharedOptions.herramientas;
  readonly labels: string[] = ["Lista de chequeo", "Prueba de hermeticidad", "Recomendación"];

  tramos = new FormArray<any>([])

  // get tramos(): FormArray {
  //   return this.form.get('tramos') as FormArray;
  // }

  private createTramo(): FormGroup {
    return new FormGroup<any>({
      check1: new FormControl(false),
      check2: new FormControl(false),
      check3: new FormControl(false),
      check4: new FormControl(false)
    });
  }

  addTramo(): void {
    this.tramos.push(this.createTramo());
  }

  removeTramo(index: number): void {
    if (this.tramos.length > 1) {
      this.tramos.removeAt(index);
    }
  }  

  ngOnInit(){
    this.addTramo()
  }
}
