import { Injectable } from '@angular/core';
import { GoFormOptions01 } from '../models/go-form-options-01';
import { Session } from '../models/session';
import { GoForm01 } from '../models/go-form-01';
// import { GauFormOptions01 } from '../models/gau-form-options-01';
import { BaseForm } from '../models/base-form';
import { GauPH } from '../models/gau-ph';
import { Step } from '../models/step';
import { Metadata } from '../models/metadata';
import { of } from 'rxjs';
import { ProcessExtract } from '../models/process_extract';
import { GauFormOptions01 } from '../models/gau-form-options-01';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // private url = "http://192.168.1.211:8000";
  private url = "http://localhost:8000";

  private filterAtributes(object: any, prefixes: string[]) {
    if (prefixes.length > 0) {
      return Object.fromEntries(
        Object
          .entries(object)
          .filter(([key, value]) => {
            return prefixes.some(prefix => key.startsWith(prefix))
          })
      );
    } else {
      return object
    }
  }

  private async fetch(request: Request): Promise<any> {
    try {
      const response = await fetch(request);

      if ([200, 401].includes(response.status)) {
        return response.json()
      } else {
        console.log(response.status)
        console.log(response.json())
        throw new Error("¡Algo anda mal en el servidor API!")
      }
    } catch (error) {
      console.error(error)
    }
  }

  async verifyUser(user: string | null | undefined, password: string | null | undefined): Promise<Session> {
    const _user = typeof (user) == 'string' ? user : ""
    const _password = typeof (password) == 'string' ? password : ""
    const request = new Request(`${this.url}/api/login`, {
      method: "POST",
      mode: "cors",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 'user': _user, 'password': _password })
    });

    return await this.fetch(request);
  }

  /**
   * Devuelve las alternativas de los items de selección simple o múltiple del formulario "Inspección Técnica de Estación GNV"
   * @returns Promise<GoFormOptions01>
   */
  async getGoFormOptions01(): Promise<GoFormOptions01 | undefined> {
    const request = new Request(`${this.url}/api/go-form-01`, {
      method: "GET",
      mode: "cors",
      headers: { 'Content-Type': 'application/json' }
    });
    let result = await this.fetch(request);
    return result
  }

  async createDocumentGoForm01(): Promise<BaseForm | undefined> {
    const request = new Request(`${this.url}/api/forms/go/1`, {
      method: "POST",
      mode: "cors",
      headers: { 'Content-Type': 'application/json' },
    });
    let result = await this.fetch(request)
    return result
  }

  async updateDocumentGoForm01(data: GoForm01, prefixes: string[]): Promise<Boolean> {
    const r = this.filterAtributes(data, prefixes)
    const request = new Request(`${this.url}/api/forms/${data._id}`, {
      method: "PATCH",
      mode: "cors",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(r)
    });
    let result = await this.fetch(request)
    return result
  }

  // async getForms(data: GoForm01): Promise<GoForm01[] | undefined> {
  async getForms(): Promise<BaseForm[] | undefined> {
    // console.log(JSON.stringify(data, (key, value) => {
    //   if(value === null){
    //     return undefined
    //   }
    //   return values
    // }))
    let query = {}
    const request = new Request(`${this.url}/api/forms`, {
      method: "get",
      mode: "cors",
      headers: { 'Content-Type': 'application/json' },
      // body: JSON.stringify(data)
      // body: JSON.stringify(query)
    });
    // console.log(request)
    let result = await this.fetch(request);
    // console.log(result)
    return result
  }

  // async getForm(doc_id: string, data: BaseForm): Promise<any>{    
  async getForm(data: BaseForm): Promise<any> {
    // const request = new Request(`${this.url}/api/data-go-form-01`, {
    const request = new Request(`${this.url}/api/forms/${data._id}`, {
      method: "GET",
      mode: "cors",
      headers: { 'Content-Type': 'application/json' },
      // body: JSON.stringify(data)
    });
    let result = await this.fetch(request);
    return result
  }

  // async getGoForm01(data: GoForm01): Promise<GoForm01 | undefined> {
  async getGoForm01(data: BaseForm): Promise<GoForm01> {
    // const request = new Request(`${this.url}/api/data-go-form-01`, {
    //   method: "POST",
    //   mode: "cors",
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(data)
    // });
    // let result = await this.fetch(request);
    // return result
    // console.log(data)
    // let result = await this.getForm("data-go-form-01",data)
    let result = await this.getForm(data)
    // console.log(result)
    return result
  }

  /**
   * Devuelve las alternativas de los items de selección simple o múltiple del formulario "Inspección Técnica de Estación GNV"
   * @returns Promise<GoFormOptions01>
   */
  async getGauFormOptions01(): Promise<GauFormOptions01 | undefined> {
    const request = new Request(`${this.url}/api/gau-form-01`, {
      method: "GET",
      mode: "cors",
      headers: { 'Content-Type': 'application/json' },
    });
    let result = await this.fetch(request);
    return result
  }

  async createDocumentGauPh(data: GauPH): Promise<GauPH | undefined> {
    const request = new Request(`${this.url}/api/procedures/`, {
      method: "POST",
      mode: "cors",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    let result = await this.fetch(request)
    return result
  }

  async updateDocumentProcedure(processExtract: ProcessExtract): Promise<ProcessExtract | undefined> {
    const request = new Request(`${this.url}/api/procedures/${processExtract._id}`, {
      method: "PATCH",
      mode: "cors",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(processExtract, function (key, value) {
        if (value === undefined) {
          return null; // Reemplaza undefined por null
        }
        return value;
      })
    });
    let result = await this.fetch(request)
    return result
  }

  async getListProcedures(office?: String, type?: String, year?: Number, month?: Number, seqId?: Number): Promise<ProcessExtract[] | []> {
    let params: String = "";

    if (office) {
      params += `/?office=${office}`

      if (type) {
        params += `&type=${type}`

        if (year) {
          params += `&year=${year}`

          if (month) {
            params += `&month=${month}`

            if (seqId) {
              params += `&seqId=${seqId}`
            }
          }
        }
      }
    }

    let url = `${this.url}/api/procedures/${params}`

    const request = new Request(url, {
      method: "GET",
      mode: "cors",
      headers: { 'Content-Type': 'application/json' },
      // body: JSON.stringify(data)
    });
    let result = await this.fetch(request)
    return result
  }

  async getStepsPh(): Promise<Step[]> {
    return [
      new Step(
        'PH_SOLICITAR_PRUEBA',
        "Solicitar ejecución de prueba",
        undefined,
        'PH_NOTIFICAR_SA'
      ),
      new Step(
        'PH_NOTIFICAR_SA',
        "Solicitar activación de protocolo correspondiente para la aplicación de prueba de hermeticidad",
        "Gerente de Atención a Usuarios",
        'PH_CONTACTAR_SOLICITANTE'
      ),
      new Step(
        'PH_CONTACTAR_SOLICITANTE',
        "Contactar al solicitante",
        "Supervisor del Área",
        'PH_NOTIFICAR_SOLICITANTE'
      ),
      new Step(
        'PH_NOTIFICAR_SOLICITANTE',
        "Notificar a solicitante la realización de la prueba",
        "Supervisor del Área",
        'PH_DESIGNAR_AT_PT'
      ),
      new Step(
        'PH_DESIGNAR_AT_PT',
        "Designar Analista Técnico y a Personal Técnico para la realización de la prueba",
        "Supervisor del Área",
        'PH_AGENDAR_CITA'
      ),
      new Step(
        'PH_AGENDAR_CITA',
        "Agendar una cita con el solicitante para aplicar la prueba",
        "Supervisor del Área",
        'PH_SOLICITAR_LOGISTICA'
      ),
      new Step(
        'PH_SOLICITAR_LOGISTICA',
        "Solicitar apoyo logístico",
        "Analista Técnico",
        'PH_REVISAR_LOGISTICA_SA'
      ),
      new Step(
        'PH_REVISAR_LOGISTICA_SA',
        "Revisar solicitud de apoyo logístico",
        "Supervisor del Área",
        'PH_REVISAR_LOGISTICA_GAU'
      ),
      new Step(
        'PH_REVISAR_LOGISTICA_GAU',
        "Revisar solicitud de apoyo logístico",
        "Gerente de Atención a Usuarios",
        'PH_PROCESAR_LOGISTICA'
      ),
      new Step(
        'PH_PROCESAR_LOGISTICA',
        "Procesar solicitud de apoyo logístico",
        "Unidad de Administración y Servicios",
        'PH_NOTIFICAR_APROBACION_LOGISTICA'
      ),
      new Step(
        'PH_NOTIFICAR_APROBACION_LOGISTICA',
        "Notificar la aprobación de apoyo logístico al Supervisor del Área",
        "Gerente de Atención a Usuarios",
        'PH_INFORMAR_RECURSOS_AT_PT'
      ),
      new Step(
        'PH_INFORMAR_RECURSOS_AT_PT',
        "Informar los recursos aprobados Analista Técnico y al Personal Técnico",
        "Supervisor del Área",
        'PH_VERIFICAR_RECURSOS'
      ),
      new Step(
        'PH_VERIFICAR_RECURSOS',
        "Verifica la existencia y el estado los recursos necesarios para la realización de la prueba",
        "Personal Técnico",
        'FIN_PROCESO'
      )
    ]
  }
}
