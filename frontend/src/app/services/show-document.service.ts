import { inject, Injectable } from '@angular/core';
import { PhFichaTecnicaDisplayComponent } from '../components/gau/ph-ficha-tecnica-display/ph-ficha-tecnica-display.component';
import { DialogData } from '../interfaces/dialog-data';
import { ApiService } from './api.service';
import { ProcessExtract } from '../interfaces/process_extract';
import { MatDialog } from '@angular/material/dialog';
import { PhSolicitudDisplayComponent } from '../components/gau/ph-solicitud-display/ph-solicitud-display.component';
import { UniversalDocumentDisplayComponent } from '../components/common/universal-document-display/universal-document-display.component';
import { PhSolicitudTemplateComponent } from '../components/gau/templates/ph-solicitud-template/ph-solicitud-template.component';

@Injectable({
  providedIn: 'root',
})
export class ShowDocumentService {
  readonly dialog = inject(MatDialog)
  readonly apiService = inject(ApiService)

  openDialog<T = any>(processExtract: ProcessExtract, stepId: string) {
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
        let params: Record<string, any> = {}
        params["selector"] = { '_id': processExtract._id }
        params["fields"] = ["_id", "solicitud"]
        const promise = this.apiService.find(params)
        // this.apiService.find(params).then(e => {
        //   const docs = e as Record<string, any>[]
        //   data.inputs = {
        //     data: structuredClone(docs[0])
        //   }
        // })
        

        

        // data.inputs = {
        //   data: docs[0]
        // }

        // component = PhSolicitudDisplayComponent;
        // width = "900px"
        data.confirmText = 'Finalizar';
        data.cancelText = 'Cerrar';
        data.component = PhSolicitudTemplateComponent;
        // data.inputs = {
        //   processExtract: processExtract
        // }
        // data.inputs = {
        //   data: docs[0]["solicitud"]
        // }

        if (promise) {
          promise.then(e => {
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
        }
        return;

        break;
      case 'GAU_PH_RESULTADO_FINAL':
        component = PhFichaTecnicaDisplayComponent;
        width = "800px"
        data.confirmText = 'Finalizar';
        data.cancelText = 'Cerrar';

        data.inputs = {
          processExtract: processExtract
        }

        break;
    }

    if (data.component != undefined) {
      console.log(data)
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
