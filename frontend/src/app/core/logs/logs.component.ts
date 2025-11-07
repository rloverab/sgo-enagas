import { Component, inject } from '@angular/core';
import { Log } from '../../interfaces/log';
import { MAT_DIALOG_DATA, MatDialogContent, MatDialogRef, MatDialogTitle, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { DialogData } from '../../interfaces/dialog-data';
import { MatTableModule } from '@angular/material/table';
import { DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { ExecutedStep } from '../../interfaces/executedStep';

@Component({
  selector: 'app-logs',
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
  styleUrl: './logs.component.css'
})
export class LogsComponent {
  readonly dialogRef = inject(MatDialogRef<LogsComponent>)
  data: DialogData = inject(MAT_DIALOG_DATA);
  displayedColumns: string[] = ["timestamp", "action", "user"]
  dataSource: ExecutedStep[] = []

  ngOnInit() {    
    this.dataSource = this.data.executedSteps ? this.data.executedSteps : []
  }
}
