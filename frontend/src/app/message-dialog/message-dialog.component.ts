import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogContent, MatDialogActions, MatDialogTitle, MatDialogRef, MAT_DIALOG_DATA, MatDialogClose } from "@angular/material/dialog";
import { DialogData } from '../interfaces/dialog-data';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-message-dialog',
  imports: [MatDialogContent, MatDialogActions, MatDialogTitle, MatDialogClose, MatButtonModule],
  templateUrl: './message-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './message-dialog.component.css'
})
export class MessageDialogComponent {
  readonly dialogRef = inject(MatDialogRef<MessageDialogComponent>)
  data: DialogData = inject(MAT_DIALOG_DATA);
  
  confirm(): void {
    this.dialogRef.close(true);
  }
}
