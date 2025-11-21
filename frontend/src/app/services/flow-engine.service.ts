import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from './api.service';
import { Step } from '../interfaces/step_v2';
import { ProcessExtract } from '../models/process_extract';
import { catchError, Observable, throwError } from 'rxjs';
import { User } from '../interfaces/user';
import { Status } from '../enums/status';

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
  private getStepById(steps: Step[], id: string): Step | undefined{
    return steps.find(s => s.id === id)
  }

  /**
   * Determina el siguiente paso según el paso actual y la selección del usuario.
   * Lanza error si falta selección en un paso condicional.
   */
  private getNextById(currentStep: Step, selection: string): string | undefined {
    const { transitions, isDecision } = currentStep

    if (!isDecision) {
      return transitions["main"] ?? null;
    } else {
      return transitions[selection] ?? null
      throw new Error(`Selección requerida inválida (${selection}) para paso condicional '${currentStep.id}'`);
    }
  }

  // Navigación
  executeStep(
    processExtract: ProcessExtract, 
    user: User, 
    selection: string
  ): Observable<ProcessExtract> {
    const { steps, currentStepId} = processExtract;

    const currentStep = this.getStepById(steps, currentStepId)

    if (!currentStep) {
      return throwError(() => new Error(`Paso actual '${currentStepId}' no encontrado`));
    }

    let nextStepId: string | undefined
    try{
      nextStepId = this.getNextById(currentStep, selection);
    }catch(err){
      return throwError(() => err)
    }

    if (!nextStepId) {
      return throwError(() => new Error(`No hay transición válida desde '${currentStepId}' con selección '${selection}'`))
    }

    // Caso: fin del proceso
    if (nextStepId === 'FIN_PROCESO') {
      processExtract.status = Status.COMPLETED;
      processExtract.currentStepId = 'FIN_PROCESO';
      return this.apiService.updateDocumentProcedure(processExtract).catch(
        catchError(err => throwError(() => ))
      )
    }
  }




}
