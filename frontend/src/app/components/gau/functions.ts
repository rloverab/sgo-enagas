import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { ProcessExtract } from "../../interfaces/process_extract";
import { ConfirmDialogComponent } from "../confirm-dialog/confirm-dialog.component";
import { Status } from "../../enums/status";
import { User } from "../../interfaces/user";
import { ApiService } from "../../services/api.service";
import { DialogData } from "../../interfaces/dialog-data";
import { PhContactarComponent } from "./ph-contactar/ph-contactar.component";
import { Step } from "../../interfaces/step";
import { PhDesignarComponent } from "./ph-designar/ph-designar.component";

export const executeStepGauPH = (
    user: User, processExtract: ProcessExtract,
    isConfirmed: boolean | Record<string, any> | ProcessExtract | string,
    apiService?: ApiService): Promise<ProcessExtract | undefined> => {
    const length = processExtract.executedSteps?.length

    // console.log(length)

    if (processExtract.executedSteps && length) {
        const currentStep = processExtract.executedSteps[length - 1].step
        console.log(currentStep)
        const key: string = isConfirmed as string
        console.log(key)
        let nextStep = processExtract.steps?.find(e => e.id === currentStep?.transitions[key])
        console.log(nextStep)
        switch (nextStep?.id) {
            // Similares
            case "SOLICITUD":
            case "DESIGNACION_PRINCIPAL":
            case "EVALUACION_COMPLEJIDAD":
            case "SOLICITUD_OPERACIONES":
            case "DESIGNACION_OPERACIONES":
            case "CONFIRMACION_TECNICOS":
            case "CONTACTO_SOLICITANTE":
            case "GESTION_LOGISTICA":
            case "VERIFICACION_EQUIPOS":
            case "REQUERIMIENTO_INSUMOS":
            case "ORDEN_SALIDA":
            case "EQUIPAMIENTO_VEHICULO":
            case "VERIFICACION_EPP_CAMPO":
            case "INSPECCION_INICIAL":
            case "REGISTRAR_MEDIDOR":
            case "PRUEBA_ARREGLO":
            case "CORREGIR_ARREGLO":
            case "PROTOCOLO_SEGURIDAD":
            case "BARRIDO_TUBERIA":
            case "INSTALACION_ARREGLO":
            case "ACONDICIONAMIENTO_TRAMO":
            case "PRUEBA_HERMETICIDAD":
            case "VARIACION_P1":
            case "VARIACION_P2":
            case "PRUEBA_JABONOSA":
            case "JABONOSA_EJECUCION":
            case "REGISTRAR_OBSERVACIONES":
            case "DESPRESURIZAR":
            case "RESULTADO_FINAL":
            case "FIRMA_TECNICA":
            case "FIRMA_RESPONSABLE":
            case "COPIA_DIGITAL":
            case "ENTREGA_FISICA":
            case "RESGUARDO_EQUIPOS":
            case "RETIRO_DEL_SITIO":
            case "ELABORACION_INFORME":
                // if (isConfirmed && nextStep) {                
                if (nextStep.isDecision) {
                    // console.log(nextStep)
                    nextStep = processExtract.steps?.find(s => {
                        const key = isConfirmed as string
                        return nextStep?.transitions[key] === s.id
                    })
                    // console.log(nextStep)
                }

                if (isConfirmed && nextStep) {
                    processExtract.executedSteps.push({
                        user: user,
                        step: nextStep
                        // step: processExtract.nextStep
                    })

                    if (nextStep.transitions["main"] === "FIN_PROCESO") {
                        processExtract.status = Status.COMPLETED
                    } else {
                        processExtract.status = Status.IN_PROGRESS
                    }

                    if (apiService) {
                        return apiService.updateDocumentProcedure(processExtract)
                    } else {
                        return Promise.resolve(undefined)
                    }
                }
                return Promise.resolve(undefined)
            // Diferentes            
            default:
                return Promise.resolve(undefined)
        }
    } else {
        return Promise.resolve(undefined)
    }
}

export const openDialogStepGauPH = <T>(processExtract: ProcessExtract, dialog: MatDialog): MatDialogRef<T> | undefined => {
    let component: new (...args: any[]) => T
    let data: DialogData = {
        title: "Actividad",
        message: "",
        cancelText: "Cancelar",
        confirmText: "Aceptar",
        otherData: undefined
    }

    const length = processExtract.executedSteps?.length

    if (processExtract.executedSteps && length) {
        // switch (processExtract.nextStep?.current) {
        const currentStep = processExtract.executedSteps[length - 1].step
        // console.log(JSON.stringify(currentStep))
        // console.log(currentStep?.transitions["main"])
        // console.log(processExtract.steps)
        const nextStep = processExtract.steps?.find(e => e.id === currentStep?.transitions["main"])

        // switch (processExtract.executedSteps[length - 1].step?.next) {
        // switch (processExtract.nextStep?.current) {
        // console.log(nextStep)
        switch (nextStep?.id) {
            // Similares
            case "SOLICITUD":
            case "DESIGNACION_PRINCIPAL":
            case "EVALUACION_COMPLEJIDAD":
            case "SOLICITUD_OPERACIONES":
            case "DESIGNACION_OPERACIONES":
            case "CONFIRMACION_TECNICOS":
            case "CONTACTO_SOLICITANTE":
            case "GESTION_LOGISTICA":
            case "VERIFICACION_EQUIPOS":
            case "REQUERIMIENTO_INSUMOS":
            case "ORDEN_SALIDA":
            case "EQUIPAMIENTO_VEHICULO":
            case "VERIFICACION_EPP_CAMPO":
            case "INSPECCION_INICIAL":
            case "REGISTRAR_MEDIDOR":
            case "PRUEBA_ARREGLO":
            case "CORREGIR_ARREGLO":
            case "PROTOCOLO_SEGURIDAD":
            case "BARRIDO_TUBERIA":
            case "INSTALACION_ARREGLO":
            case "ACONDICIONAMIENTO_TRAMO":
            case "PRUEBA_HERMETICIDAD":
            case "VARIACION_P1":
            case "VARIACION_P2":
            case "PRUEBA_JABONOSA":
            case "JABONOSA_EJECUCION":
            case "REGISTRAR_OBSERVACIONES":
            case "DESPRESURIZAR":
            case "RESULTADO_FINAL":
            case "FIRMA_TECNICA":
            case "FIRMA_RESPONSABLE":
            case "COPIA_DIGITAL":
            case "ENTREGA_FISICA":
            case "RESGUARDO_EQUIPOS":
            case "RETIRO_DEL_SITIO":
            case "ELABORACION_INFORME":
                component = ConfirmDialogComponent as unknown as new (...args: any[]) => T;
                data.message = `${nextStep ? nextStep.action : ""}`
                data.confirmText = "Si"
                data.cancelText = "No"
                data.otherData = nextStep
                break;
            //Diferentes
            default:
                throw new Error(`No se encontró componente para el paso`);
        }

        return dialog.open<T>(component, {
            data: data,
            disableClose: true
        });
    } else {
        return undefined
    }
}