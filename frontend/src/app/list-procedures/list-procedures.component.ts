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

  openDialogLogs(row:ProcessExtract){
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
  }

  private enhancedProcessExtract(processExtracts: ProcessExtract[]): ProcessExtract[] {
    processExtracts.forEach(pe => {
      const step = pe.steps?.find(e => e.currentStep == pe.currentStep);
      pe.descriptionStep = step?.description;
    })
    return processExtracts;
  }
}