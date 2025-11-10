import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { ProcessExtract } from "../models/process_extract";
import { ConfirmDialogComponent } from "../core/confirm-dialog/confirm-dialog.component";
import { Status } from "../enums/status";
import { User } from "../interfaces/user";
import { ApiService } from "../services/api.service";
import { DialogData } from "../interfaces/dialog-data";
import { PhContactarComponent } from "./ph-contactar/ph-contactar.component";
import { Step } from "../interfaces/step";

export const executeStepGauPH = (user: User, processExtract: ProcessExtract, isConfirmed: boolean | Record<string, any> | ProcessExtract, apiService?: ApiService): Promise<ProcessExtract | undefined> => {
    const length = processExtract.executedSteps?.length

    if (processExtract.executedSteps && length) {
        // switch (processExtract.nextStep?.current) {
        const currentStep = processExtract.executedSteps[length - 1].step
        const nextSteps = processExtract.steps?.filter(e => e.current === currentStep?.next)

        // switch (processExtract.executedSteps[length - 1].step?.next) {
        // switch (processExtract.nextStep?.current) {
        switch (currentStep?.next) {
            // Similares
            case 'PH_NOTIFICAR_SA':
                if (isConfirmed && nextSteps) {
                    processExtract.executedSteps.push({
                        user: user,
                        step: nextSteps[0]
                        // step: processExtract.nextStep
                    })

                    if (nextSteps[0].next === "FIN_PROCESO") {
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
            case 'PH_CONTACTAR_SOLICITANTE':
                if (isConfirmed) {
                    const entrevistaTelefono: Record<string, any> = isConfirmed as object
                    const contacto = (entrevistaTelefono["entrevistaTelefono"]["contactoSolicitante"] ?? '-').toString().trim().toLowerCase();
                    const condiciones = (entrevistaTelefono["entrevistaTelefono"]["condicionesCumplidas"] ?? '-').toString().trim().toLowerCase();
                    const options = processExtract.steps?.filter(e => e.current === currentStep.next)
                    let step: Step | undefined = undefined

                    if (contacto === "si" && condiciones === "si") {
                        step = options?.find(e => e.next?.endsWith("_SI"))
                        console.log("Entró SI")
                    } else {
                        step = options?.find(e => e.next?.endsWith("_NO"))
                        console.log("Entró NO")
                    }

                    if (step) {
                        if (step.next == "FIN_PROCESO") {
                            processExtract.status = Status.COMPLETED
                        } else {
                            processExtract.status = Status.IN_PROGRESS
                        }

                        processExtract.executedSteps.push({
                            user: user,
                            step: step
                        })

                        let record: Record<string, any> = processExtract

                        if (typeof isConfirmed !== 'boolean') {
                            const keys = Object.keys(isConfirmed)

                            keys.forEach(key => {
                                // console.log(key)
                                record[key] = isConfirmed[key]
                            })
                        }

                        if (apiService) {
                            return apiService.updateDocumentProcedure(record)
                        } else {
                            return Promise.resolve(undefined)
                        }
                    }

                    // processExtract.logs?.push({
                    //     user: user,
                    //     message: nextSteps[0].step?.description
                    // })

                    // processExtract.executedSteps.push({
                    //     user: user,
                    //     step: nextSteps[0].step
                    // })

                    // if (nextSteps[0].step?.next == "FIN_PROCESO") {
                    //     // processExtract.nextStep = undefined

                    //     processExtract.status = Status.COMPLETED
                    // } else {
                    //     const entrevistaTelefono: Record<string, any> = isConfirmed as object
                    //     console.log(JSON.stringify(entrevistaTelefono))
                    //     const options = processExtract.steps?.filter(e => e.current == processExtract.nextStep?.current)
                    //     let step: Step | undefined = undefined

                    //     if (entrevistaTelefono["contactoSolicitante"] === "si") {
                    //         if (entrevistaTelefono["condicionesCumplidas"] === "si") {
                    //             step = options?.find(e => e.next?.endsWith("_SI"))

                    //         } else {
                    //             step = options?.find(e => e.next?.endsWith("_NO"))
                    //         }
                    //     } else {
                    //         step = options?.find(e => e.next?.endsWith("_NO"))
                    //     }

                    //     // processExtract.nextStep = processExtract.getStep(step?.next)
                    //     // processExtract.nextStep = step
                    //     processExtract.status = Status.IN_PROGRESS
                    // }

                    // let record: Record<string, any> = processExtract

                    // if (typeof isConfirmed !== 'boolean') {
                    //     const keys = Object.keys(isConfirmed)

                    //     keys.forEach(key => {
                    //         console.log(key)
                    //         // record[key] = isConfirmed[key]
                    //     })
                    // }

                    // if (apiService) {
                    //     return apiService.updateDocumentProcedure(record)
                    // } else {
                    //     return Promise.resolve(undefined)
                    // }
                }
                return Promise.resolve(undefined)
            case 'PH_NOTIFICAR_GAU_NO_FACTIBLE_NO':
            case 'PH_NOTIFICAR_SOLICITANTE_SI':
            case 'PH_NOTIFICAR_APROBACION_LOGISTICA':
            case 'PH_INFORMAR_RECURSOS_AT_PT':
            case 'PH_VERIFICAR_RECURSOS':
                if (isConfirmed && nextSteps) {
                    processExtract.executedSteps.push({
                        user: user,
                        step: nextSteps[0]
                        // step: processExtract.nextStep
                    })

                    if (nextSteps[0].next === "FIN_PROCESO") {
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
                // if (isConfirmed) {
                //     processExtract.logs?.push({
                //         user: user,
                //         message: nextSteps[0].step?.description
                //     })

                //     processExtract.executedSteps.push({
                //         user: user,
                //         step: nextSteps[0].step
                //     })

                //     if (nextSteps[0].step?.next == "FIN_PROCESO") {
                //         // processExtract.nextStep = undefined

                //         processExtract.status = Status.COMPLETED
                //     } else {
                //         // processExtract.nextStep = processExtract.getStep(processExtract.nextStep?.next)
                //         processExtract.status = Status.IN_PROGRESS
                //     }

                //     if (apiService) {
                //         return apiService.updateDocumentProcedure(processExtract)
                //     } else {
                //         return Promise.resolve(undefined)
                //     }
                // }
                // return Promise.resolve(undefined)

            // Diferenciadas
            case 'PH_DESIGNAR_AT_PT':
            case 'PH_AGENDAR_CITA':
            case 'PH_SOLICITAR_LOGISTICA':
            case 'PH_REVISAR_LOGISTICA_SA':
            case 'PH_REVISAR_LOGISTICA_GAU':
            case 'PH_PROCESAR_LOGISTICA':
                if (isConfirmed) {
                    processExtract.executedSteps.push({
                        user: user,
                        step: processExtract.nextStep
                    })
                    if (processExtract.nextStep?.next == "FIN_PROCESO") {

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
                // if (isConfirmed) {
                //     processExtract.logs?.push({
                //         user: user,
                //         message: nextSteps[0].step?.description
                //     })

                //     processExtract.executedSteps.push({
                //         user: user,
                //         step: nextSteps[0].step
                //     })

                //     if (nextSteps[0].step?.next == "FIN_PROCESO") {
                //         // processExtract.nextStep = undefined

                //         processExtract.status = Status.COMPLETED
                //     } else {
                //         // processExtract.nextStep = processExtract.getStep(processExtract.nextStep?.next)
                //         processExtract.status = Status.IN_PROGRESS
                //     }

                //     if (apiService) {
                //         return apiService.updateDocumentProcedure(processExtract)
                //     } else {
                //         return Promise.resolve(undefined)
                //     }
                // }
                // return Promise.resolve(undefined)
            // break;                   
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
        confirmText: "Aceptar"
    }

    const length = processExtract.executedSteps?.length

    if (processExtract.executedSteps && length) {
        // switch (processExtract.nextStep?.current) {
        const currentStep = processExtract.executedSteps[length - 1].step
        const nextSteps = processExtract.steps?.filter(e => e.current === currentStep?.next)

        // switch (processExtract.executedSteps[length - 1].step?.next) {
        // switch (processExtract.nextStep?.current) {

        switch (currentStep?.next) {
            // Similares
            case 'PH_NOTIFICAR_SA':
            case 'PH_NOTIFICAR_GAU_NO_FACTIBLE_NO':
            case 'PH_NOTIFICAR_SOLICITANTE_SI':
            case 'PH_NOTIFICAR_APROBACION_LOGISTICA':
                component = ConfirmDialogComponent as unknown as new (...args: any[]) => T;
                data.message = `¿${nextSteps ? nextSteps[0].description : ""}?`
                data.confirmText = "Si"
                data.cancelText = "No"
                break
            case 'PH_CONTACTAR_SOLICITANTE':
                component = PhContactarComponent as unknown as new (...args: any[]) => T;
                data.message = ""
                data.confirmText = ""
                data.cancelText = ""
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
                data.message = `¿${nextSteps ? nextSteps[0].description : ""}?`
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
                data.message = `¿${nextSteps ? nextSteps[0].description : ""}?`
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
    }else{
        return undefined
    }
}