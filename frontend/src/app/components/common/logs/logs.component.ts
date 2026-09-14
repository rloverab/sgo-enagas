import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogContent, MatDialogRef, MatDialogTitle, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { DialogData } from '../../../interfaces/dialog-data';
import { ExecutedStep } from '../../../interfaces/executedStep';

@Component({
  selector: 'app-logs',
  standalone: true,
  imports: [
    MatTableModule,
    MatDialogTitle,
    MatDialogContent,
    DatePipe,
    MatDialogActions,
    MatButtonModule,
    MatDialogClose
  ],
  templateUrl: './logs.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './logs.component.css'
})
export class LogsComponent {
  readonly dialogRef = inject(MatDialogRef<LogsComponent>)
  data: DialogData = inject(MAT_DIALOG_DATA);
  displayedColumns: string[] = ["timestamp", "action", "user"]
  dataSource: ExecutedStep[] = []

  ngOnInit() {
    const dataSource: ExecutedStep[] = this.data.executedSteps ? this.data.executedSteps : []
    this.dataSource = [...dataSource].sort((a, b) => {
      const dateA: Date | undefined = a.createdAt ? new Date(a.createdAt) : undefined
      const dateB: Date | undefined = b.createdAt ? new Date(b.createdAt) : undefined

      // Si ambos tienen fecha: orden descendente
      if (dateA && dateB) {
        return dateB.getTime() - dateA.getTime();
      }

      // Si solo A tiene fecha → A va antes (más reciente)
      if (dateA && !dateB) return -1;

      // Si solo B tiene fecha → B va antes
      if (!dateA && dateB) return 1;

      // Ninguno tiene fecha → mantener orden original (estable)
      return 0;
    })
    // this.dataSource = dataSource
  }
}
