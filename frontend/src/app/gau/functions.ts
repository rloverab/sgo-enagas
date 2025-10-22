import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { Step } from "../models/step";
import { ProcessExtract } from "../models/process_extract";
import { ConfirmDialogComponent } from "../core/confirm-dialog/confirm-dialog.component";
import { Status } from "../enums/status";

export const executeStepGauPH = (processExtract: ProcessExtract, isConfirmed: boolean) => {
    switch (processExtract.nextStep?.current) {
        // Similares
        case 'PH_NOTIFICAR_SA':
        case 'PH_CONTACTAR_SOLICITANTE':
        case 'PH_NOTIFICAR_SOLICITANTE':
        case 'PH_NOTIFICAR_APROBACION_LOGISTICA':
        case 'PH_INFORMAR_RECURSOS_AT_PT':
        case 'PH_VERIFICAR_RECURSOS':
            if (isConfirmed) {
                if (processExtract.nextStep.next == "FIN_PROCESO") {
                    processExtract.nextStep = undefined
                    processExtract.status = Status.COMPLETED
                } else {
                    processExtract.nextStep = processExtract.getStep(processExtract.nextStep?.next)
                    processExtract.status = Status.IN_PROGRESS
                }
            }
            break;

        // Diferenciadas
        case 'PH_DESIGNAR_AT_PT':
        case 'PH_AGENDAR_CITA':
        case 'PH_SOLICITAR_LOGISTICA':
        case 'PH_REVISAR_LOGISTICA_SA':
        case 'PH_REVISAR_LOGISTICA_GAU':
        case 'PH_PROCESAR_LOGISTICA':
            if (isConfirmed) {
                if (processExtract.nextStep.next == "FIN_PROCESO") {
                    processExtract.nextStep = undefined
                    processExtract.status = Status.COMPLETED
                } else {
                    processExtract.nextStep = processExtract.getStep(processExtract.nextStep?.next)
                    processExtract.status = Status.IN_PROGRESS
                }
            }            
            break;
    }
}

export const openDialogStepGauPH = <T>(processExtract: ProcessExtract, dialog: MatDialog): MatDialogRef<T> | undefined => {
    let component: new (...args: any[]) => T

    switch (processExtract.nextStep?.current) {
        // Similares
        case 'PH_NOTIFICAR_SA':
        case 'PH_CONTACTAR_SOLICITANTE':
        case 'PH_NOTIFICAR_SOLICITANTE':
        case 'PH_NOTIFICAR_APROBACION_LOGISTICA':
        case 'PH_INFORMAR_RECURSOS_AT_PT':
        case 'PH_VERIFICAR_RECURSOS':
            component = ConfirmDialogComponent as unknown as new (...args: any[]) => T;
            break

        // Diferenciadas
        case 'PH_DESIGNAR_AT_PT':
        case 'PH_AGENDAR_CITA':
        case 'PH_SOLICITAR_LOGISTICA':
        case 'PH_REVISAR_LOGISTICA_SA':
        case 'PH_REVISAR_LOGISTICA_GAU':
        case 'PH_PROCESAR_LOGISTICA':
            component = ConfirmDialogComponent as unknown as new (...args: any[]) => T;
            break;
        default:
            throw new Error(`No se encontró componente para el paso`);
    }

    return dialog.open<T>(component, {
        data: {
            title: "Acción",
            message: processExtract.nextStep?.description,
            cancelText: "Cancelar",
            confirmText: "Aceptar"
        },
        disableClose: true
    });
}