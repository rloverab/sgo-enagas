import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogContent, MatDialogActions, MatDialogRef, MatDialogTitle, MatDialogClose, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { DialogData } from '../../../interfaces/dialog-data';
import { Step } from '../../../interfaces/step_v2';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [
    MatDialogContent, 
    MatDialogActions, 
    MatDialogTitle, 
    MatDialogClose, 
    MatButtonModule
  ],
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConfirmDialogComponent {
  readonly dialogRef = inject(MatDialogRef<ConfirmDialogComponent>)
  readonly apiService = inject(ApiService)
  data: DialogData = inject(MAT_DIALOG_DATA);
  nextStep: Step | undefined = this.data.inputs?.["currentStep"]
  isDecision: boolean = this.nextStep ? Object.keys(this.nextStep?.transitions).length > 1 : false;

  ngOnInit(){    
    // console.log(this.nextStep)
  }  

  confirm(text: string): void {
    this.dialogRef.close(text);
  }

  cancel(): void {
    this.dialogRef.close(undefined);
  }
}