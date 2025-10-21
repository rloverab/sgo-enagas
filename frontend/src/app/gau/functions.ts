import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { Step } from "../models/step";
import { ComponentType } from "@angular/cdk/overlay";
import { Component } from "@angular/core";
import { ProcessExtract } from "../models/process_extract";

export const executeStepGauPH = (step: Step) => {
    switch (step.current) {
        // Similares
        case 'PH_NOTIFICAR_SA':
        case 'PH_CONTACTAR_SOLICITANTE':
        case 'PH_NOTIFICAR_SOLICITANTE':
        case 'PH_NOTIFICAR_APROBACION_LOGISTICA':
        case 'PH_INFORMAR_RECURSOS_AT_PT':
        case 'PH_VERIFICAR_RECURSOS':
            break

        // Diferenciadas
        case 'PH_DESIGNAR_AT_PT':
        case 'PH_AGENDAR_CITA':
        case 'PH_SOLICITAR_LOGISTICA':
        case 'PH_REVISAR_LOGISTICA_SA':
        case 'PH_REVISAR_LOGISTICA_GAU':
        case 'PH_PROCESAR_LOGISTICA':
            break;
    }
}

export const openDialogStepGauPH = <T>(processExtract: ProcessExtract, dialog: MatDialog, component: new () => T): MatDialogRef<T> | undefined => {
    switch (processExtract.nextStep?.current) {
        // Similares
        case 'PH_NOTIFICAR_SA':
        case 'PH_CONTACTAR_SOLICITANTE':
        case 'PH_NOTIFICAR_SOLICITANTE':
        case 'PH_NOTIFICAR_APROBACION_LOGISTICA':
        case 'PH_INFORMAR_RECURSOS_AT_PT':
        case 'PH_VERIFICAR_RECURSOS':
            const dialogRef1 = dialog.open(component, {
                data: {
                title: "Acción",
                message: processExtract.nextStep?.description,
                cancelText: "Cancelar",
                confirmText: "Aceptar"
              },
              disableClose: true
            })
            return dialogRef1
            // break

            // Diferenciadas
    //     case 'PH_DESIGNAR_AT_PT':
    //     case 'PH_AGENDAR_CITA':
    //     case 'PH_SOLICITAR_LOGISTICA':
    //     case 'PH_REVISAR_LOGISTICA_SA':
    //     case 'PH_REVISAR_LOGISTICA_GAU':
    //     case 'PH_PROCESAR_LOGISTICA':
    //         break;
    }

    return undefined
}