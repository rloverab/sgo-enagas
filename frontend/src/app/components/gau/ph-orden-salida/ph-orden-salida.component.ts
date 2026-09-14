import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from "@angular/material/dialog";
import { ProcessExtract } from '../../../interfaces/process_extract';
import { DialogData } from '../../../interfaces/dialog-data';
import { Step } from '../../../interfaces/step_v2';
import { ApiService } from '../../../services/api.service';
import { MatDivider } from "@angular/material/divider";
import { MatIcon } from "@angular/material/icon";
import { MatListModule } from "@angular/material/list";
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-ph-orden-salida',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatDivider,
    MatIcon,
    MatListModule
],
  templateUrl: './ph-orden-salida.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ph-orden-salida.component.css',
})
export class PhOrdenSalidaComponent implements OnInit{  
  readonly dialogRef = inject(MatDialogRef<PhOrdenSalidaComponent>);
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
  readonly processExtract: ProcessExtract = this.data.inputs?.["processExtract"]
  readonly currentStep: Step = this.data.inputs?.["currentStep"]
  readonly apiService: ApiService = inject(ApiService);
  
  equiposSeguridad: string[] = []
  herramientas: string[] = []
  total = this.equiposSeguridad.length + this.herramientas.length

  ngOnInit(): void {
    const params: Record<string, any> = {
      'selector': {'_id': this.processExtract._id},
      'fields': ["_id", "checkList"]
    }
    const promise = this.apiService.find(params)

    promise.then(e => {
      const result = e as Record<string, any>[]

      if (result){
      const checkList = result[0]["checkList"] as Record<string, any>
      console.log(e)
      this.equiposSeguridad = checkList["equiposSeguridad"] as string[] || []
      this.herramientas = checkList["herramientas"] as string[] || []
      this.total = this.equiposSeguridad.length + this.herramientas.length
      }
      
    })
  }

  confirm(text: string): void {
    this.dialogRef.close(text);
  }

  cancel(): void {
    this.dialogRef.close(undefined);
  }
}
