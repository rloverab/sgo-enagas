import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from './api.service';
import { Step } from '../interfaces/step_v2';
import { ProcessExtract } from '../interfaces/process_extract';
import { Status } from '../enums/status';
import { DialogData } from '../interfaces/dialog-data';
import { ConfirmDialogComponent } from '../components/common/confirm-dialog/confirm-dialog.component';
import { PhDesignarComponent } from '../components/gau/ph-designar/ph-designar.component';
import { PhAgendarPruebaComponent } from '../components/gau/ph-agendar-prueba/ph-agendar-prueba.component';
import { PhCheckListComponent } from '../components/gau/ph-check-list/ph-check-list.component';
import { GestionLogisticaComponent } from '../components/oas/gestion-logistica/gestion-logistica.component';
import { PhFichaTecnicaFormComponent } from '../components/gau/ph-ficha-tecnica-form/ph-ficha-tecnica-form.component';
import { UserResponse } from './auth/auth.service';
import { PhEvaluarSolicitudComponent } from '../components/gau/ph-evaluar-solicitud/ph-evaluar-solicitud.component';
import { PhOrdenSalidaComponent } from '../components/gau/ph-orden-salida/ph-orden-salida.component';

@Injectable({
  providedIn: 'root'
})
export class FlowEngineService {
  readonly dialog = inject(MatDialog)
  private apiService = inject(ApiService)

  // Utilidades

  /**
   * Devuelve un paso de una lista mediante su id.
   * Si no se encuentra ningún paso con el id dado, devuelve `undefined`.
   * 
   * @param steps - Lista de pasos en la que se realizará la búsqueda. 
   * @param id - Identificador único del paso a buscar. 
   * @returns El paso correspondiente al `id`, o `undefined` si no se encuentra.
   */
  getStepById(steps: Step[], id: string): Step | undefined {
    return steps.find(s => s.id === id)
  }

  /**
   * Determina el siguiente paso según el paso actual y la selección del usuario.
   * Lanza error si falta selección en un paso condicional.
   */
  getNextById(currentStep: Step, selection: string): string | undefined {
    const { transitions, isDecision } = currentStep

    const transition: string | null = transitions[selection] ?? null

    if (transition == null) {
      throw new Error(`Selección requerida inválida (${selection}) para paso condicional '${currentStep.id}'`);
    }

    return transition

    // if (!isDecision) {
    //   return transitions["main"] ?? null;
    // } else {
    //   return transitions[selection] ?? null
    //   throw new Error(`Selección requerida inválida (${selection}) para paso condicional '${currentStep.id}'`);
    // }
  }

  // Navigación

  /**
   * Ejecuta el paso actual y avanza al siguiente.
   * 
   * @param processExtract 
   * @param user 
   * @param selection 
   * @returns ProcessExtract actualizado (resuelto en Promise)
   */
  executeStep(
    processExtract: ProcessExtract,
    user: UserResponse,
    selection: string
  ): Promise<ProcessExtract> {
    const { steps, currentStepId } = processExtract;

    const currentStep = this.getStepById(steps, currentStepId)
    if (!currentStep) {
      throw new Error(`Paso actual '${currentStepId}' no encontrado`);
    }

    let nextStepId: string | undefined
    try {
      nextStepId = this.getNextById(currentStep, selection);
    } catch (err) {
      throw err;
    }

    if (!nextStepId) {
      throw new Error(`No hay transición válida desde '${currentStepId}' con selección '${selection}'`)
    }

    // Caso: fin del proceso
    if (nextStepId === 'FIN_PROCESO') {
      // if (nextStepId.includes('FIN_PROCESO')) {
      processExtract.status = Status.COMPLETED;
      processExtract.currentStepId = 'FIN_PROCESO';
      try {
        return this.apiService.updateActivity(processExtract, true);
      } catch (err: any) {
        throw new Error(`Error al guardar estado final: ${err.message || err}`)
      }
    }

    // Registrar paso actual como ejecutado
    processExtract.executedSteps?.push({
      user: user,
      step: currentStep
    });

    // Avanzar estado
    processExtract.currentStepId = nextStepId;
    processExtract.status = Status.IN_PROGRESS;

    // Caso: paso intermedio
    const nextStep = this.getStepById(steps, nextStepId);
    if (!nextStep) {
      throw new Error(`Paso destino '${nextStepId}' no encontrado`)
    }

    // processExtract.nextStep = nextStep

    if (nextStep.skip) {
      return this.executeStep(processExtract, user, nextStep.skip)
    }

    try {
      return this.apiService.updateActivity(processExtract, true);
    } catch (err: any) {
      throw new Error(`Error al avanzar al paso '${nextStepId}': ${err.message || err}`)
    }
  }

  // Inicialización

  initializeProcess(processExtract: ProcessExtract, firstStepId: string = 'SOLICITUD') {
    const firstStep = this.getStepById(processExtract.steps, firstStepId);
    if (!firstStep) {
      throw new Error(`Paso inicial '${firstStepId}' no encontrado`);
    }

    processExtract.currentStepId = firstStepId;
    processExtract.executedSteps = [];
    processExtract.status = Status.IN_PROGRESS;
  }

  // Diálogos

  // openDialogForCurrentStep<T = any>(processExtract: ProcessExtract): Promise<string | undefined> {
  openDialogCurrentStep<T = any>(processExtract: ProcessExtract): Promise<string> {
    return new Promise((resolve) => {
      const { steps, currentStepId } = processExtract;
      const currentStep = this.getStepById(steps, currentStepId);
      let width = "";

      if (!currentStep) {
        // resolve(undefined);
        throw new Error(`No hay paso actual (!currentStep)`)
        // return;
      }

      const data: DialogData = {
        title: currentStep.title || 'Actividad',
        message: currentStep.action || currentStep.description,
        cancelText: currentStep.isDecision ? 'No' : 'Cancelar',
        confirmText: currentStep.isDecision ? 'Si' : 'Aceptar',
        // otherData: currentStep
        inputs: {
          processExtract: processExtract,
          currentStep: currentStep
        }
      }

      let component: any;
      switch (currentStep.id) {
        // case 'SOLICITUD':
        case 'GAU_PH_EVALUACION_SOLICITUD':
          // component = ConfirmDialogComponent;
          component = PhEvaluarSolicitudComponent;
          data.title = currentStep.action;
          data.inputs = {
            processExtract: processExtract,
            currentStep: currentStep

          };
          data.cancelText = 'Cancelar';
          data.confirmText = 'Confirmar';
          // data.message = `<p>${data.message}</p>`;
          // data.message += `<p>Solicitud: <u>${processExtract._id?.toUpperCase()}</u></p>`
          break;
        case 'GAU_PH_DESIGNACION_PRINCIPAL':
          component = PhDesignarComponent;
          data.title = currentStep.action;
          data.inputs = {
            department: "Gerencia de Atención a Usuarios",
            leaders: "Técnico",
            supporters: "Técnico",
            processExtract: processExtract,
            currentStep: currentStep
          }
          break;
        case 'GAU_PH_DESIGNACION_OPERACIONES':
          component = PhDesignarComponent;
          data.title = currentStep.action;
          data.inputs = {
            department: "Gerencia de Operaciones",
            leaders: "Técnico",
            supporters: "Técnico",
            leadersDisabled: true,
            processExtract: processExtract,
            currentStep: currentStep
          }
          break;
        case 'GAU_PH_CONTACTO_SOLICITANTE':
          component = PhAgendarPruebaComponent;
          data.confirmText = 'Guardar';
          data.inputs = {
            processExtract: processExtract,
            currentStep: currentStep
          }
          break;
        case 'GAU_PH_GESTION_LOGISTICA':
          component = GestionLogisticaComponent
          data.confirmText = "Registrar"
          break;
        case 'GAU_PH_VERIFICACION_EQUIPOS':
          component = PhCheckListComponent;
          width = "800px"
          data.confirmText = 'Guardar';
          data.cancelText = 'Cancelar';
          data.inputs = {
            processExtract: processExtract,
            currentStep: currentStep
          }
          break;
        case 'GAU_PH_ORDEN_SALIDA':
          component = PhOrdenSalidaComponent;
          width = "600px"
          data.title = 'Generar orden de salida';
          data.confirmText = 'Generar';
          data.cancelText = 'Cancelar';
          data.inputs = {
            processExtract: processExtract,
            currentStep: currentStep
          }
          break;
        case 'GAU_PH_RESULTADO_FINAL':
          component = PhFichaTecnicaFormComponent;
          width = "800px"
          data.confirmText = 'Guardar';
          data.cancelText = 'Cancelar';
          data.inputs = {
            processExtract: processExtract,
            currentStep: currentStep
          }
          break;
        // case 'GAU_PH_ELABORACION_INFORME':
        //   component = PhFichaTecnicaDisplayComponent;
        //   width = "800px"
        //   data.confirmText = 'Finalizar';
        //   data.cancelText = 'Cancelar';
        //   data.otherData = {
        //     processExtract: processExtract,
        //     currentStep: currentStep
        //   }
        //   break;
        default:
          component = ConfirmDialogComponent
      }

      const dialogRef = this.dialog.open<T>(component, {
        data: data,
        disableClose: true,
        enterAnimationDuration: 200,
        exitAnimationDuration: 200,
        width: width
      })

      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          // console.log(result)
          resolve(result);
        }
        // }else{
        //   throw new Error(`Sin respuesta del cuadro de dialogo`);
        // }
      });
    });
  }
}
