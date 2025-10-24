import { Component, inject } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { ApiService } from '../services/api.service';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { UpperCasePipe } from '@angular/common';
import { ProcessExtract } from '../models/process_extract';
import { MatDialog } from '@angular/material/dialog';
import { LogsComponent } from '../core/logs/logs.component';
import { executeStepGauPH, openDialogStepGauPH } from '../gau/functions';
import { User } from '../models/user';

@Component({
  selector: 'app-list-procedures',
  imports: [
    MatDividerModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    UpperCasePipe
  ],
  templateUrl: './list-procedures.component.html',
  styleUrl: './list-procedures.component.css'
})
export class ListProceduresComponent {
  private apiService: ApiService = inject(ApiService)
  // dataSource = ELEMENT_DATA;
  dataSource: ProcessExtract[] = [];
  columnsToDisplay = ['Identificador', 'Descripción', 'Estado'];
  columnsId = ['_id', 'metadata.descrip', 'status'];
  columnsToDisplayWithExpand = [...this.columnsId, 'expand'];
  expandedElement: ProcessExtract | null = null;
  dialog = inject(MatDialog)
  user: User = {
    role: ["*"],
    person: {
      firstName: "Roger",
      secondName: "Alejandro",
      firstLastName: "Lovera",
      secondLastName: "Bonilla",
      idNumber: "16000000"
    }
  }

  /** Checks whether an element is expanded. */
  isExpanded(element: ProcessExtract): boolean {
    return this.expandedElement === element;
  }

  /** Toggles the expanded state of an element. */
  toggle(element: ProcessExtract) {
    this.expandedElement = this.isExpanded(element) ? null : element;
  }

  openDialogLogs(row: ProcessExtract) {
    this.dialog.open(LogsComponent, {
      width: '800px',
      maxWidth: "100vw",
      data: {
        title: "Registro",
        message: "Message",
        cancelText: "Cancelar",
        confirmText: "Aceptar",
        logs: row.logs

      },
      disableClose: true
    })
  }

  ngOnInit() {
    this.apiService.getListProcedures(
      undefined,
      undefined,
      undefined,
      undefined,
      undefined)
      .then(e => this.dataSource = this.enhancedProcessExtract(e))
    // .then(e => this.dataSource = e)
  }

  private enhancedProcessExtract(processExtracts: ProcessExtract[]): ProcessExtract[] {
    // processExtracts.forEach(pe => {
    //   // const step = pe.steps?.find(e => e.currentStep == pe.currentStep);
    //   // pe.descriptionStep = step?.description;
    //   const step = pe.getStep(pe.currentStep?.currentStep)
    //   pe.currentStep = step
    // })
    // return processExtracts;
    let pes: ProcessExtract[] = []

    processExtracts.forEach(pe => {
      pes.push(new ProcessExtract(
        pe._id,
        pe._rev,
        pe.metadata,
        pe.logs,
        pe.nextStep,
        pe.steps,
        pe.status
      ))
    })
    return pes;
  }

  openDialogEjecutar(processExtract: ProcessExtract) {
    switch (processExtract.metadata?.office?.code) {
      case 'gau': // Solo PH por el momento
        openDialogStepGauPH(processExtract, this.dialog)
          ?.afterClosed()
          .subscribe(isConfirmed => {
            if (isConfirmed) {
              executeStepGauPH(this.user, processExtract, isConfirmed, this.apiService)
              // alert(processExtract.nextStep?.current)
            }
          })
        break;
      //     let step = processExtract.nextStep?.current;

      //     switch (step) {
      //       case 'PH_NOTIFICAR_SA':
      //       case 'PH_CONTACTAR_SOLICITANTE':
      //       case 'PH_NOTIFICAR_SOLICITANTE':
      //       case 'PH_NOTIFICAR_APROBACION_LOGISTICA':
      //       case 'PH_INFORMAR_RECURSOS_AT_PT':
      //       case 'PH_VERIFICAR_RECURSOS':
      //         const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      //           data: {
      //             title: "Acción",
      //             message: processExtract.nextStep?.description,
      //             cancelText: "Cancelar",
      //             confirmText: "Aceptar"
      //           },
      //           disableClose: true
      //         })
      //         dialogRef.afterClosed().subscribe(result => {
      //           if (result) {
      //             processExtract.nextStep = processExtract.getStep(processExtract.nextStep?.next)
      //             processExtract.status = Status.IN_PROGRESS
      //             // this.enhancedProcessExtract(this.dataSource)
      //           }
      //         })
      //         break;
      //       case 'PH_DESIGNAR_AT_PT':
      //       case 'PH_AGENDAR_CITA':
      //       case 'PH_SOLICITAR_LOGISTICA':
      //       case 'PH_REVISAR_LOGISTICA_1':
      //       case 'PH_REVISAR_LOGISTICA_2':
      //       case 'PH_PROCESAR_LOGISTICA':          
      //         const dialogRef2 = this.dialog.open(ConfirmDialogComponent, {
      //           data: {
      //             title: "Acción",
      //             message: processExtract.nextStep?.description,
      //             cancelText: "Cancelar",.cur
      //             confirmText: "Aceptar"
      //           },
      //           disableClose: true
      //         })
      //         dialogRef2.afterClosed().subscribe(result => {
      //           if (result) {
      //             if (processExtract.nextStep?.next == "FIN_PROCESO") {
      //               processExtract.nextStep = undefined
      //               processExtract.status = Status.COMPLETED
      //             }else{
      //               processExtract.nextStep = processExtract.getStep(processExtract.nextStep?.next)
      //               processExtract.status = Status.IN_PROGRESS  
      //             }
      //             // this.enhancedProcessExtract(this.dataSource)
      //           }
      //         })
      //         break;

      //     }
      //     break;
      // }
    }
  }
}