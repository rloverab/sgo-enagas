import { inject, Injectable } from '@angular/core';
import { GoFormOptions01 } from '../models/go-form-options-01';
import { Session } from '../models/session';
import { GoForm01 } from '../interfaces/go-form-01';
// import { GauFormOptions01 } from '../models/gau-form-options-01';
import { BaseForm } from '../interfaces/base-form';
import { GauPH } from '../interfaces/gau-ph';
import { Step } from '../interfaces/step';
import { ProcessExtract } from '../interfaces/process_extract';
import { GauFormOptions01 } from '../models/gau-form-options-01';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { UserResponse } from './auth/auth.service';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient)
  // private url = "http://sgo.enagas.gob.ve";
  // private url = "http://localhost:8000";
  private readonly API_URL = environment.apiUrl;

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

  // async verifyUser(user: string | null | undefined, password: string | null | undefined): Promise<Session> {
  //   const _user = typeof (user) == 'string' ? user : ""
  //   const _password = typeof (password) == 'string' ? password : ""
  //   const request = new Request(`${this.API_URL}/api/login`, {
  //     method: "POST",
  //     mode: "cors",
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ 'user': _user, 'password': _password })
  //   });

  //   return await this.fetch(request);
  // }

  /**
   * Devuelve las alternativas de los items de selección simple o múltiple del formulario "Inspección Técnica de Estación GNV"
   * @returns Promise<GoFormOptions01>
   */
  // async getGoFormOptions01(): Promise<GoFormOptions01 | undefined> {
  //   const request = new Request(`${this.API_URL}/api/go-form-01`, {
  //     method: "GET",
  //     mode: "cors",
  //     headers: { 'Content-Type': 'application/json' }
  //   });
  //   let result = await this.fetch(request);
  //   return result
  // }

  async createDocumentGoForm01(): Promise<BaseForm | undefined> {
    const request = new Request(`${this.API_URL}/api/forms/go/1`, {
      method: "POST",
      mode: "cors",
      headers: { 'Content-Type': 'application/json' },
    });
    let result = await this.fetch(request)
    return result
  }

  async updateDocumentGoForm01(data: GoForm01, prefixes: string[]): Promise<Boolean> {
    const r = this.filterAtributes(data, prefixes)
    const request = new Request(`${this.API_URL}/api/forms/${data._id}`, {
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
    const request = new Request(`${this.API_URL}/api/forms`, {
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
    const request = new Request(`${this.API_URL}/api/forms/${data._id}`, {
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
    const request = new Request(`${this.API_URL}/api/gau-form-01`, {
      method: "GET",
      mode: "cors",
      headers: { 'Content-Type': 'application/json' },
    });
    let result = await this.fetch(request);
    return result
  }

async createDocumentGauPh(data: GauPH) {
    const url = '/api/activities/gau/ph/';

    try {
      const observable = this.http.post<GauPH>(url,data, {
        headers: {'Content-Type': 'application/json'},
        withCredentials: true
      })
      const result = await firstValueFrom(observable);
      return result;
    }catch(error){
      this.handleError('createDocumentGauPh', error)
      throw error;
    }

    // const response = await fetch(url, {
    //   method: 'POST',
    //   mode: 'cors',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(data)
    // });

    // if (!response.ok) {
    //   const errorData = await response.json().catch(() => ({ detail: 'Error desconocido' }));
    //   throw new Error(errorData.detail || 'Error al registrar el solicitud')
    // }

    // return await response.json()
  }

  // async updateDocumentProcedure(record: Record<string,any>): Promise<ProcessExtract | undefined> {
  async updateActivity(record: Record<string, any>): Promise<ProcessExtract> {
    const cleanRecord = JSON.parse(JSON.stringify(record, (key, value) => {
      return value === undefined ? null : value;
    }));

    // console.log(cleanRecord)
    
    // const apiUrl = `${this.API_URL}/api/activities/${record["_id"]}`;
    const apiUrl = `/api/activities/${record["_id"]}`;

    try {
      const observable = this.http.patch<ProcessExtract>(
        apiUrl, 
        cleanRecord,
        {
          headers: {'Content-Type': 'application/json'},
          withCredentials: true
        }
      );

      const result = await firstValueFrom(observable);

      return result;

    } catch(error) {
      console.error('❌ Error en updateActivity:', error);

      throw error;
    }
  }

  // async updateDocumentProcedureOld(record: Record<string, any>): Promise<ProcessExtract> {
  //   const request = new Request(`${this.url}/api/activities/${record["_id"]}`, {
  //     method: "PATCH",
  //     mode: "cors",
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify(record, function (key, value) {
  //       if (value === undefined) {
  //         return null; // Reemplaza undefined por null
  //       }
  //       return value;
  //     })
  //   });
  //   let result = await this.fetch(request)
  //   return result
  // }

  async getActivity(doc_id: string){
    const url = `/api/activities/${doc_id}`;

    try{
      const observable = this.http.get<GauPH>(url);
      const data = await firstValueFrom(observable);
      
      return data;
    }catch(error){
      this.handleError('getActivity', error);
      return {};
    }

  }

  async getActivities(
    office?: string,
    type?: string,
    year?: Number,
    month?: Number,
    seqId?: Number
  ): Promise<ProcessExtract[]> { 
    let params = new HttpParams();
    
    if (office) params = params.set('office', office);
    if (type) params = params.set('type', type);
    if (year) params = params.set('year', year.toString());
    if (month) params = params.set('month', month.toString());
    if (seqId) params = params.set('seqId', seqId.toString());

    // const apiUrl = `${this.API_URL}/api/activities`;
    const url = '/api/activities';

    try{
      const observable = this.http.get<ProcessExtract[]>(url, { params });
      const data = await firstValueFrom(observable);
      
      return data;
    }catch(error){
      this.handleError('getActivities', error);
      return [];
    }
  }

  async getActivitiesByDepartment(id: string): Promise<ProcessExtract[]>{
    const url = `/api/activities/department/${id}`;

    try{
      const observable = this.http.get<ProcessExtract[]>(url);
      const data = await firstValueFrom(observable);

      return data;
    }catch(error){
      this.handleError('getActivitiesByDepartment', error);
      return [];
    }
  }

  async getStepsPh(): Promise<Step[]> {
    return [
      {
        current: 'PH_SOLICITAR_PRUEBA',
        description: "Solicitar ejecución de prueba",
        role: undefined,
        next: 'PH_NOTIFICAR_SA'
      },
      {
        current: 'PH_NOTIFICAR_SA',
        description: "Solicitar activación de protocolo correspondiente para la aplicación de prueba de hermeticidad",
        role: "Gerente de Atención a Usuarios",
        next: 'PH_CONTACTAR_SOLICITANTE'
      },
      {
        current: 'PH_CONTACTAR_SOLICITANTE',
        description: "Contactar al solicitante",
        role: "Supervisor del Área",
        next: 'PH_NOTIFICAR_GAU_NO_FACTIBLE_NO'
      },
      {
        current: 'PH_NOTIFICAR_GAU_NO_FACTIBLE_NO',
        description: 'Notificar al Gerente de Atención a Usuarios el motivo de la no aplicación de la prueba',
        role: 'Supervisor del Área',
        next: 'FIN_PROCESO'
      },
      {
        current: 'PH_CONTACTAR_SOLICITANTE',
        description: "Contactar al solicitante",
        role: "Supervisor del Área",
        next: 'PH_NOTIFICAR_SOLICITANTE_SI'
      },
      {
        current: 'PH_NOTIFICAR_SOLICITANTE_SI',
        description: "Notificar a solicitante la realización de la prueba",
        role: "Supervisor del Área",
        next: 'PH_DESIGNAR_AT_PT'
      },
      {
        current: 'PH_DESIGNAR_AT_PT',
        description: "Designar Analista Técnico y a Personal Técnico para la realización de la prueba",
        role: "Supervisor del Área",
        next: 'PH_AGENDAR_CITA'
      },
      {
        current: 'PH_AGENDAR_CITA',
        description: "Agendar una cita con el solicitante para aplicar la prueba",
        role: "Supervisor del Área",
        next: 'PH_SOLICITAR_LOGISTICA'
      },
      {
        current: 'PH_SOLICITAR_LOGISTICA',
        description: "Solicitar apoyo logístico",
        role: "Analista Técnico",
        next: 'PH_REVISAR_LOGISTICA_SA'
      },
      {
        current: 'PH_REVISAR_LOGISTICA_SA',
        description: "Revisar solicitud de apoyo logístico",
        role: "Supervisor del Área",
        next: 'PH_REVISAR_LOGISTICA_GAU'
      },
      {
        current: 'PH_REVISAR_LOGISTICA_GAU',
        description: "Revisar solicitud de apoyo logístico",
        role: "Gerente de Atención a Usuarios",
        next: 'PH_PROCESAR_LOGISTICA'
      },
      {
        current: 'PH_PROCESAR_LOGISTICA',
        description: "Procesar solicitud de apoyo logístico",
        role: "Unidad de Administración y Servicios",
        next: 'PH_NOTIFICAR_APROBACION_LOGISTICA'
      },
      {
        current: 'PH_NOTIFICAR_APROBACION_LOGISTICA',
        description: "Notificar la aprobación de apoyo logístico al Supervisor del Área",
        role: "Gerente de Atención a Usuarios",
        next: 'PH_INFORMAR_RECURSOS_AT_PT'
      },
      {
        current: 'PH_INFORMAR_RECURSOS_AT_PT',
        description: "Informar los recursos aprobados Analista Técnico y al Personal Técnico",
        role: "Supervisor del Área",
        next: 'PH_VERIFICAR_RECURSOS'
      },
      {
        current: 'PH_VERIFICAR_RECURSOS',
        description: "Verifica la existencia y el estado los recursos necesarios para la realización de la prueba",
        role: "Personal Técnico",
        next: 'FIN_PROCESO'
      }
    ]
  }

  async getUsers(department?: string, position?: string ): Promise<UserResponse[]> {
    let params = new HttpParams();
    
    if (department) params = params.set('department', department);
    if (position) params = params.set('position', position);

    // const apiUrl = `${this.API_URL}/api/users`;
    const url = '/api/users';

    try {
      const observable = this.http.get<UserResponse[]>(url, { params });
      const data = await firstValueFrom(observable);

      return data;
    }catch(error){
      this.handleError('getUsers', error)
      return []
    }
  }

  // Método auxiliar para manejar errores consistentemente
  private handleError(methodName: string, error: unknown): void {
    let message = 'Error desconocido';

    if (error instanceof HttpErrorResponse) {
      // Errores de HTTP (4xx, 5xx)
      if (error.error?.detail) {
        message = error.error.detail; // Mensaje del backend FastAPI
      } else if (error.error?.message) {
        message = error.error.message;
      } else {
        message = `HTTP ${error.status}: ${error.statusText}`;
      }
    } else if (error instanceof Error) {
      message = error.message;
    }

    console.error(`❌ Error en ${methodName}:`, message);
    // Aquí podrías añadir un servicio de notificaciones (toast/snackbar)
  }
}
