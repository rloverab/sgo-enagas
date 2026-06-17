import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { ApiService } from '../../services/api.service';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { UpperCasePipe } from '@angular/common';
import { ProcessExtract } from '../../interfaces/process_extract';
import { MatDialog } from '@angular/material/dialog';
import { FlowEngineService } from '../../services/flow-engine.service';
import { MatMenuModule } from '@angular/material/menu';
import { LogsComponent } from '../common/logs/logs.component';
import { UserResponse } from '../../services/auth/auth.service';
import { ShowDocumentService } from '../../services/show-document.service';

interface ExtractDoc {
  stepName: string;
  documentName: string;
}

@Component({
  selector: 'app-list-procedures',
  imports: [
    MatDividerModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    UpperCasePipe
  ],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: './list-procedures.component.html',
  styleUrl: './list-procedures.component.css'
})
export class ListProceduresComponent {
  private apiService: ApiService = inject(ApiService)
  private flowEngineService: FlowEngineService = inject(FlowEngineService)
  private showDocumentService: ShowDocumentService = inject(ShowDocumentService)
  // dataSource = ELEMENT_DATA;
  dataSource: ProcessExtract[] = [];
  columnsToDisplay = ['Identificador', 'Descripción', 'Estado'];
  columnsId = ['_id', 'metadata.descrip', 'status'];
  columnsToDisplayWithExpand = [...this.columnsId, 'expand'];
  expandedElement: ProcessExtract | null = null;
  dialog = inject(MatDialog)
  readonly storeUser = localStorage.getItem("user")
  user: UserResponse = this.storeUser ? JSON.parse(this.storeUser) : {}
  // user: UserResponse = this.storeUser ? JSON.parse(this.storeUser) : {
  //   email: "string",
  //   name1: "string",
  //   name2: "string",
  //   lastName1: "string",
  //   lastName2: "string",
  //   department: "string",
  //   position: "string",
  //   role: "string"
  // }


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

  getDocumentsName(processExtract: ProcessExtract): ExtractDoc[]{
    let es = processExtract.executedSteps
    let documents: ExtractDoc[] = []
    
    if (es && es.length > 0) {
      es.forEach(e => {
        if (e.step?.documentName != undefined){
          documents.push({
            stepName: e.step.id,
            documentName: e.step.documentName
          })
        }
      })
    }

    return documents
  }

  updateDataSources() {
    const department_id = this.user.department?.id
    const roles = this.user.roles
    let promise: Promise<ProcessExtract[]> | undefined = undefined

    if (roles && roles.includes("superuser")) {
      promise = this.apiService.getActivities(undefined, undefined, undefined, undefined, undefined)
    } else if (department_id) {
      promise = this.apiService.getActivities(undefined, undefined, undefined, undefined, undefined)
    }

    if (promise) {
      promise.then(e => {
        const dataSource = this.enhancedProcessExtract(e)
        this.dataSource = [...dataSource].sort((a, b) => (b._id ?? '').localeCompare(a._id ?? ''))
      })
    }

    // if (department_id) {
    //   this.apiService.getActivitiesByDepartment(department_id)
    //     .then(e => {
    //       const dataSource = this.enhancedProcessExtract(e)
    //       this.dataSource = [...dataSource].sort((a, b) => (b._id ?? '').localeCompare(a._id ?? ''))
    //     })
    // }
  }

  private enhancedProcessExtract(processExtracts: ProcessExtract[]): ProcessExtract[] {
    let pes: ProcessExtract[] = []

    processExtracts.forEach(pe => {
      pes.push({
        _id: pe._id,
        _rev: pe._rev,
        metadata: pe.metadata,
        logs: pe.logs,
        nextStep: this.flowEngineService.getStepById(pe.steps, pe.currentStepId),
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
        this.flowEngineService.openDialogCurrentStep(processExtract)
          .then(selection => {
            this.flowEngineService.executeStep(processExtract, this.user, selection)
              .then(result => {
                if (result) {
                  this.updateDataSources()
                }
              })
              .catch(e => {
                console.error(e)
              })
          })
          .catch(e => {
            console.error(e)
          })
        break;
    }
  }

  openDialogDocument(processExtract: ProcessExtract, stepId: string) {
    this.showDocumentService.openDialog(processExtract, stepId)
  }

  enableBtnEjecutar(processExtract: ProcessExtract) {
    const userDepartmentId = this.user.department?.id
    const userPositionTitle = this.user.position?.title
    const userRoles = this.user.roles
    const departments = processExtract.nextStep?.departments
    const positions = processExtract.nextStep?.positions

    if (userRoles?.includes("superuser")) {
      return true
    } else if (userDepartmentId && userPositionTitle && departments && positions) {
      return departments.includes(userDepartmentId) && positions.includes(userPositionTitle)
    }

    return true
  }

  ngOnInit() {
    this.updateDataSources()
  }
}