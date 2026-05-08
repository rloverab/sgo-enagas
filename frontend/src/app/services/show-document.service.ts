import { inject, Injectable } from '@angular/core';
import { PhFichaTecnicaDisplayComponent } from '../components/gau/ph-ficha-tecnica-display/ph-ficha-tecnica-display.component';
import { DialogData } from '../interfaces/dialog-data';
import { ApiService } from './api.service';
import { ProcessExtract } from '../interfaces/process_extract';
import { MatDialog } from '@angular/material/dialog';
import { PhSolicitudDisplayComponent } from '../components/gau/ph-solicitud-display/ph-solicitud-display.component';

@Injectable({
  providedIn: 'root',
})
export class ShowDocumentService {
  readonly dialog = inject(MatDialog)
  readonly apiService = inject(ApiService)

  openDialog<T = any>(processExtract: ProcessExtract, stepId: string) {
    let width = "";
    let component: any | undefined = undefined;
    const data: DialogData = {
      title: 'Actividad',
      message: "",
      cancelText: 'Cerrar',
      confirmText: 'Aceptar',
      // otherData: currentStep
      // otherData: {
      //   processExtract: processExtract,
      //   currentStep: currentStep
      // }
    }

    switch (stepId) {
      case 'GAU_PH_REGISTRO_SOLICITUD':
        component = PhSolicitudDisplayComponent;
        width = "800px"
        data.confirmText = 'Finalizar';
        data.cancelText = 'Cerrar';

        data.otherData = {
          processExtract: processExtract
        }

        break;
      case 'GAU_PH_RESULTADO_FINAL':
        component = PhFichaTecnicaDisplayComponent;
        width = "800px"
        data.confirmText = 'Finalizar';
        data.cancelText = 'Cerrar';

        data.otherData = {
          processExtract: processExtract
        }

        break;
    }

    if (component != undefined) {
      this.dialog.open<T>(component, {
        data: data,
        disableClose: true,
        enterAnimationDuration: 200,
        exitAnimationDuration: 200,
        width: width
      })
    }


  }
}
