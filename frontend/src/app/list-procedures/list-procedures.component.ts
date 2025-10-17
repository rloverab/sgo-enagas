import { Component, inject } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { ApiService } from '../services/api.service';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { UpperCasePipe } from '@angular/common';
import { ProcessExtract } from '../models/process_extract';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../core/confirm-dialog/confirm-dialog.component';
import { LogsComponent } from '../core/logs/logs.component';
import { Status } from '../enums/status';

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
        title: "Test",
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
      case 'gau':
        let step = processExtract.nextStep;
        switch (step) {
          case 'PH_NOTIFICAR_SA':
            const dialogRef = this.dialog.open(ConfirmDialogComponent, {
              data: {
                title: "Acción",
                message: "¿Desea notificar al Supervisor del Área?",
                cancelText: "No",
                confirmText: "Si"
              },
              disableClose: true
            })
            dialogRef.afterClosed().subscribe(result => {
              if (result) {
                processExtract.nextStep = processExtract.getStep(processExtract.nextStep?.nextStep)
                processExtract.status = Status.COMPLETED
                // this.enhancedProcessExtract(this.dataSource)
              }
            })
            break;
        }
        break;
    }
  }
}