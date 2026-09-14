import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DialogData } from '../../../interfaces/dialog-data';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ProcessExtract } from '../../../interfaces/process_extract';
import { Step } from '../../../interfaces/step_v2';
import { ApiService } from '../../../services/api.service';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { SharedOptionsService } from '../../../services/shared-options.service';

@Component({
  selector: 'app-ph-check-list',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    FormsModule,
    MatDialogModule,
    MatStepperModule,
    MatFormFieldModule,
    MatCheckboxModule,
    MatButtonModule,
    MatListModule
],
  templateUrl: './ph-check-list.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ph-check-list.component.css',
})
export class PhCheckListComponent {
  readonly dialogRef = inject(MatDialogRef<PhCheckListComponent>)
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
  readonly processExtract: ProcessExtract = this.data.inputs?.["processExtract"]
  readonly currentStep: Step = this.data.inputs?.["currentStep"]
  readonly apiService: ApiService = inject(ApiService);
  readonly shareOptions: SharedOptionsService = inject(SharedOptionsService);

  readonly equiposSeguridad = this.shareOptions.EQUIPOS_SEGURIDAD;
  readonly herramientas = this.shareOptions.HERRAMIENTAS;
  
  // itemsForm1 = {
  //   cascos: "Cascos de seguridad",
  //   guantes: "Guantes de seguridad",
  //   gafas: "Gafas de seguridad",
  //   calzado: "Calzado de seguridad",
  //   protectores: "Protectores auditivos"
  // }

  // itemsForm2 = {
  //   arregloMecanico: "Arreglo mecánico",
  //   compresor: "Compresor",
  //   mangueraAltaPresion: "Manguera de alta presión",
  //   radios: "Walkie-Talkies",
  //   infladorPortatil: "Inflador portatil",
  //   linterna: "Linterna",
  //   flexometro: "Cinta métrica de 5m",
  //   extensionElectrica: "Extensión eléctrica industrial",
  //   extintor: "Extintor (PQS) 10lbs (4kg)",
  //   solucionJabonosa: "Solución jabonosa",
  //   esponja: "Esponja",
  //   cajaHerramientas: "Caja de herramientas metálica (19\")",
  //   alicate: "Alicate de 8\"",
  //   llavesAjustables15p: "Llaves ajustables 15\"",
  //   llavesAjustables12p: "Llaves ajustables 12\"",
  //   llavesTubo12p: "Llave de tubo 12\"",
  //   llavesTubo8p: "Llave de tubo 8\"",
  //   martillo: "Martillo de bola 540g",
  //   destornilladores: "Kit de destornilladores",
  //   llavesFijas: "Juegos de llaves fijas (5/16\" - 3/4\")",
  //   llavesCombinadas: "Juego de llaves combinadas (7mm a 24mm)",
  //   acopladorAire: "Kit acoplador de aire (coenctor 1/4\" NPT",
  //   codos: "3 Codos 90\" - 1/2\" - HG - NPT",
  //   taponesMacho: "3 Tapones macho - 1/2\" - HG - NPT",
  //   taponesCapa: "3 Tapones capa (tapón hembra) - 1/4\" - HG - NPT",
  //   selladorRoscaLiquido: "Sellador de rosca líquido (118 ml)",
  //   cintaSelladoPtfe: "Cinta de sellado de PTFE (1/2\"x520\")",
  //   cintaEnmascarar: "Cinta de enmascarar (tirro papel) (3/4\"x30mts)"
  // }

  // listValues1: string[] = Object.values(this.itemsForm1)
  // listValues2: string[] = Object.values(this.itemsForm2)

  // form1 = new FormGroup({
  //   casco: new FormControl(false),
  //   guantes: new FormControl(false),
  //   gafas: new FormControl(false),
  //   calzado: new FormControl(false),
  //   braga: new FormControl(false),
  //   protectores: new FormControl(false)
  // })
  // form2 = new FormGroup({
  //   arregloMecanico: new FormControl(false),
  //   compresor: new FormControl(false),
  //   mangueraAltaPresion: new FormControl(false),
  //   radios: new FormControl(false),
  //   cantidadRadios: new FormControl(0),
  //   infladorPortatil: new FormControl(false),
  //   linterna: new FormControl(false),
  //   flexometro: new FormControl(false),
  //   extensionElectrica: new FormControl(false),
  //   extintor: new FormControl(false),
  //   solucionJabonosa: new FormControl(false),
  //   esponja: new FormControl(false),
  //   cajaHerramientas: new FormControl(false),
  //   alicate: new FormControl(false),
  //   llavesAjustables15p: new FormControl(false),
  //   llavesAjustables12p: new FormControl(false),
  //   llavesTubo12p: new FormControl(false),
  //   llavesTubo8p: new FormControl(false),
  //   martillo: new FormControl(false),
  //   destornilladores: new FormControl(false),
  //   llavesFijas: new FormControl(false),
  //   llavesCombinadas: new FormControl(false),
  //   acopladorAire: new FormControl(false),
  //   codos: new FormControl(false),
  //   taponesMacho: new FormControl(false),
  //   taponesCapa: new FormControl(false),
  //   selladorRoscaLiquido: new FormControl(false),
  //   cintaSelladoPtfe: new FormControl(false),
  //   cintaEnmascarar: new FormControl(false)
  // })

  ctrlEquiposSeguridad = new FormControl()
  ctrlHerramientas = new FormControl()

  // form1 = new FormGroup({
  //   itemList: new FormControl()
  // })
  // form2 = new FormGroup({
  //   itemList: new FormControl()
  // })

  form = new FormGroup({
    equiposSeguridad: this.ctrlEquiposSeguridad,
    herramientas: this.ctrlHerramientas
  })

  onSubmit(){
    let key = "";
    let record = {...this.processExtract}

    key = "checkList"
    record[key] = {
      equiposSeguridad: this.ctrlEquiposSeguridad.value,
      herramientas: this.ctrlHerramientas.value
    }

    this.apiService.updateActivity(record)
      .then(() => {
        this.confirm('alt2')
      })
      .catch(e => {
        console.error(e)
        this.cancel()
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
