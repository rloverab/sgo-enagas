import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { ProcessExtract } from "../models/process_extract";
import { ConfirmDialogComponent } from "../core/confirm-dialog/confirm-dialog.component";
import { Status } from "../enums/status";
import { Log } from "../models/log";
import { User } from "../models/user";
import { ApiService } from "../services/api.service";
import { DialogData } from "../interfaces/dialog-data";
import { PhContactarComponent } from "./ph-contactar/ph-contactar.component";

export const executeStepGauPH = (user: User, processExtract: ProcessExtract, isConfirmed: boolean, apiService?: ApiService): Promise<ProcessExtract | undefined> => {

    switch (processExtract.nextStep?.current) {
        // Similares
        case 'PH_NOTIFICAR_SA':
            if (isConfirmed) {
                processExtract.logs?.push(new Log(
                    user,
                    processExtract.nextStep.description
                ))

                if (processExtract.nextStep.next == "FIN_PROCESO") {
                    processExtract.nextStep = undefined

                    processExtract.status = Status.COMPLETED
                } else {
                    processExtract.nextStep = processExtract.getStep(processExtract.nextStep?.next)
                    processExtract.status = Status.IN_PROGRESS
                }

                if (apiService) {
                    return apiService.updateDocumentProcedure(processExtract)
                } else {
                    return Promise.resolve(undefined)
                }
            }
            return Promise.resolve(undefined)
        case 'PH_CONTACTAR_SOLICITANTE':
        case 'PH_NOTIFICAR_SOLICITANTE':
        case 'PH_NOTIFICAR_APROBACION_LOGISTICA':
        case 'PH_INFORMAR_RECURSOS_AT_PT':
        case 'PH_VERIFICAR_RECURSOS':
            if (isConfirmed) {
                processExtract.logs?.push(new Log(
                    user,
                    processExtract.nextStep.description
                ))

                if (processExtract.nextStep.next == "FIN_PROCESO") {
                    processExtract.nextStep = undefined

                    processExtract.status = Status.COMPLETED
                } else {
                    processExtract.nextStep = processExtract.getStep(processExtract.nextStep?.next)
                    processExtract.status = Status.IN_PROGRESS
                }

                if (apiService) {
                    return apiService.updateDocumentProcedure(processExtract)
                } else {
                    return Promise.resolve(undefined)
                }
            }
            return Promise.resolve(undefined)

        // Diferenciadas
        case 'PH_DESIGNAR_AT_PT':
        case 'PH_AGENDAR_CITA':
        case 'PH_SOLICITAR_LOGISTICA':
        case 'PH_REVISAR_LOGISTICA_SA':
        case 'PH_REVISAR_LOGISTICA_GAU':
        case 'PH_PROCESAR_LOGISTICA':
            if (isConfirmed) {
                processExtract.logs?.push(new Log(
                    user,
                    processExtract.nextStep.description
                ))

                if (processExtract.nextStep.next == "FIN_PROCESO") {
                    processExtract.nextStep = undefined
                    processExtract.status = Status.COMPLETED
                } else {
                    processExtract.nextStep = processExtract.getStep(processExtract.nextStep?.next)
                    processExtract.status = Status.IN_PROGRESS
                }

                if (apiService) {
                    return apiService.updateDocumentProcedure(processExtract)
                } else {
                    return Promise.resolve(undefined)
                }
            }
            return Promise.resolve(undefined)
        // break;                   
        default:
            return Promise.resolve(undefined)
    }
}

export const openDialogStepGauPH = <T>(processExtract: ProcessExtract, dialog: MatDialog): MatDialogRef<T> | undefined => {
    let component: new (...args: any[]) => T
    let data: DialogData = {
        title: "Actividad",
        message: "",
        cancelText: "Cancelar",
        confirmText: "Aceptar"
    }

    switch (processExtract.nextStep?.current) {
        // Similares
        case 'PH_NOTIFICAR_SA':
        case 'PH_NOTIFICAR_SOLICITANTE':
        case 'PH_NOTIFICAR_APROBACION_LOGISTICA':
            component = ConfirmDialogComponent as unknown as new (...args: any[]) => T;
            data.message = `¿${processExtract.nextStep.description}?`
            data.confirmText = "Si"
            data.cancelText = "No"
            break
        case 'PH_CONTACTAR_SOLICITANTE':
            component = PhContactarComponent as unknown as new (...args: any[]) => T;
            data.message = `¿${processExtract.nextStep.description}?`
            data.confirmText = "Si"
            data.cancelText = "No"
            data.title = "Registro de contacto con el solicitante"
            return dialog.open<T>(component, {
                width: '800px',
                maxWidth: "100vw",
                data: data,
                disableClose: true
            });
        case 'PH_INFORMAR_RECURSOS_AT_PT':
        case 'PH_VERIFICAR_RECURSOS':
            component = ConfirmDialogComponent as unknown as new (...args: any[]) => T;
            data.message = `¿${processExtract.nextStep.description}?`
            data.confirmText = "Si"
            data.cancelText = "No"
            break

        // Diferenciadas
        case 'PH_DESIGNAR_AT_PT':
        case 'PH_AGENDAR_CITA':
        case 'PH_SOLICITAR_LOGISTICA':
        case 'PH_REVISAR_LOGISTICA_SA':
        case 'PH_REVISAR_LOGISTICA_GAU':
        case 'PH_PROCESAR_LOGISTICA':
            component = ConfirmDialogComponent as unknown as new (...args: any[]) => T;
            data.message = `¿${processExtract.nextStep.description}?`
            data.confirmText = "Si"
            data.cancelText = "No"
            break;
        default:
            throw new Error(`No se encontró componente para el paso`);
    }

    return dialog.open<T>(component, {
        data: data,
        disableClose: true
    });
}