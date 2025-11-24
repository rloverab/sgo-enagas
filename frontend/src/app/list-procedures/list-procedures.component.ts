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
import { User } from '../interfaces/user';
import { Step } from '../interfaces/step_v2';
import { FlowEngineService } from '../services/flow-engine.service';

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
  private flowEngineService: FlowEngineService = inject(FlowEngineService)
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
    return this.expandedElement?._id === element._id;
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
        executedSteps: row.executedSteps

      },
      disableClose: true
    })
  }

  updateDataSources() {
    this.apiService.getListProcedures(
      undefined,
      undefined,
      undefined,
      undefined,
      undefined)
      .then(e => {
        const dataSource = this.enhancedProcessExtract(e)
        this.dataSource = [...dataSource].sort((a, b) => (b._id ?? '').localeCompare(a._id ?? ''))
      })
  }

  ngOnInit() {
    this.updateDataSources()
  }

  private enhancedProcessExtract(processExtracts: ProcessExtract[]): ProcessExtract[] {
    let pes: ProcessExtract[] = []

    processExtracts.forEach(pe => {
      const length = pe.executedSteps?.length
      let nextStep: Step | undefined = undefined;

      if (pe.executedSteps && length) {
        const executeStep = pe.executedSteps[length - 1]
        const step = executeStep.step

        console.log(step)

        if (step?.isDecision) {
          nextStep = step
        } else {
          nextStep = pe.steps?.find(e => !step?.isDecision && e.id === step?.transitions["main"])
        }
        
        console.log(nextStep)
      }

      pes.push({
        _id: pe._id,
        _rev: pe._rev,
        metadata: pe.metadata,
        logs: pe.logs,
        nextStep: nextStep,
        executedSteps: pe.executedSteps,
        steps: pe.steps,
        status: pe.status,
        currentStepId: pe.currentStepId
      })
    })
    return pes;
  }

  openDialogEjecutar(processExtract: ProcessExtract) {
    switch (processExtract.metadata?.office?.code) {
      case 'gau': // Solo PH por el momento
        this.flowEngineService.openDialogForCurrentStep(processExtract)
        .then(selection => {
          this.flowEngineService.executeStep(processExtract,this.user,selection)
          .then(j => {
            console.log("j")
            console.log(j)
          })
          this.updateDataSources()
        })
        .catch(e => console.error(e))
        // openDialogStepGauPH(processExtract, this.dialog)
        //   ?.afterClosed()
        //   .subscribe(isConfirmed => {
        //     if (isConfirmed) {
        //       executeStepGauPH(this.user, processExtract, isConfirmed, this.apiService)
        //         .then(e => {
        //           if (e) {
        //             this.updateDataSources()
        //           }
        //         })
        //         .catch(e => {
        //           console.error(e)
        //         })
        //       // alert(processExtract.nextStep?.current)
        //     }
        //   })
        break;
    }
  }
}