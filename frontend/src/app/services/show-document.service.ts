import { inject, Injectable } from '@angular/core';
import { PhFichaTecnicaDisplayComponent } from '../components/gau/ph-ficha-tecnica-display/ph-ficha-tecnica-display.component';
import { DialogData } from '../interfaces/dialog-data';
import { ApiService } from './api.service';
import { ProcessExtract } from '../interfaces/process_extract';
import { MatDialog } from '@angular/material/dialog';
import { UniversalDocumentDisplayComponent } from '../components/common/universal-document-display/universal-document-display.component';
import { PhSolicitudTemplateComponent } from '../components/gau/templates/ph-solicitud-template/ph-solicitud-template.component';
import { PhOrdenSalidaTemplateComponent } from '../components/gau/templates/ph-orden-salida-template/ph-orden-salida-template.component';

@Injectable({
  providedIn: 'root',
})
export class ShowDocumentService {
  readonly dialog = inject(MatDialog)
  readonly apiService = inject(ApiService)

  openDialog(processExtract: ProcessExtract, stepId: string) {
    let width = "900px";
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
        data.confirmText = 'Finalizar';
        data.cancelText = 'Cerrar';
        data.component = PhSolicitudTemplateComponent;
        // data.inputs = {
        //   processExtract: processExtract
        // }
        // data.inputs = {
        //   data: docs[0]["solicitud"]
        // }
        this.apiService
          .find({
            "selector": { '_id': processExtract._id },
            "fields": ["_id", "solicitud"]
          })
          .then(e => {
            const docs = e as Record<string, any>[]
            data.inputs = {
              data: docs[0]
            }

            this.dialog.open(UniversalDocumentDisplayComponent, {
              disableClose: true,
              enterAnimationDuration: 200,
              exitAnimationDuration: 200,
              width: width,
              data: data
            })
          })
        return;
      case 'GAU_PH_ORDEN_SALIDA':
        component = PhOrdenSalidaTemplateComponent
        this.apiService
          .find({
            "selector": { '_id': processExtract._id },
            "fields": ["_id", "checkList", "executedSteps"]
          })
          .then(e => {
            let docs = e as Record<string, any>[]
            data.component = PhOrdenSalidaTemplateComponent

            this.apiService.getUsers("Gerencia de Operaciones", "Gerente").then(j => {
              if (j) {
                docs[0]["userEntrega"] = j[0]
              }

              data.inputs = {
                data: docs[0] as Record<string, any>
              }

              this.dialog.open(UniversalDocumentDisplayComponent, {
                disableClose: true,
                enterAnimationDuration: 200,
                exitAnimationDuration: 200,
                width: width,
                data: data
              })
            })

            // data.inputs = {
            //   data: docs[0]
            // }


          })


        break;
      case 'GAU_PH_RESULTADO_FINAL':
        component = PhFichaTecnicaDisplayComponent;
        // width = "800px"
        data.confirmText = 'Finalizar';
        data.cancelText = 'Cerrar';

        data.inputs = {
          processExtract: processExtract
        }

        break;
    }

    if (data.component != undefined) {
      this.dialog.open(UniversalDocumentDisplayComponent, {
        disableClose: true,
        enterAnimationDuration: 200,
        exitAnimationDuration: 200,
        width: width,
        data: data
      })

      // this.dialog.open<T>(component, {
      //   data: data,
      //   disableClose: true,
      //   enterAnimationDuration: 200,
      //   exitAnimationDuration: 200,
      //   width: width
      // })
    }


  }
}
