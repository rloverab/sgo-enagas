import { inject, Injectable } from '@angular/core';
import { GauPH } from '../interfaces/gau-ph';
import { ProcessExtract } from '../interfaces/process_extract';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { UserResponse } from './auth/auth.service';
import { F } from '@angular/cdk/keycodes';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient)

  async find(params: Record<string, any>) {
    const url = `/api/couchdb/find`    

    try{
      const observable = this.http.post(url, params, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
      })
      const result = await firstValueFrom(observable);
      return result;
    }catch(error){
      throw error
    }
  }

  async createDocumentGauPh(data: GauPH) {
    const url = '/api/activities/gau/ph/';
    console.log(data)

    try {
      const observable = this.http.post<GauPH>(url, data, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
      })
      const result = await firstValueFrom(observable);
      return result;
    } catch (error) {
      this.handleError('createDocumentGauPh', error)
      throw error;
    }
  }

  async updateActivity(record: Record<string, any>, notify: boolean = false): Promise<ProcessExtract> {    
    const cleanRecord = JSON.parse(JSON.stringify(record, (key, value) => {
      return value === undefined ? null : value;
    }));

    const apiUrl = `/api/activities/${record["_id"]}${notify ? "?notify=true" : "?notify=false"}`;

    try {
      const observable = this.http.patch<ProcessExtract>(
        apiUrl,
        cleanRecord,
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true
        }
      );

      const result = await firstValueFrom(observable);

      return result;

    } catch (error) {
      console.error('❌ Error en updateActivity:', error);

      throw error;
    }
  }

  async getActivity(doc_id: string, fields?: string[]) {
    let f = ""

    if (fields) {
      f += "?"
      fields.forEach(e => {
        f += `fields=${e}&`
      })
    }

    const url = `/api/activities/${doc_id}${f}`;

    try {
      const observable = this.http.get<GauPH>(url);
      const data = await firstValueFrom(observable);

      return data;
    } catch (error) {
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

    const url = '/api/activities';

    try {
      const observable = this.http.get<ProcessExtract[]>(url, { params });
      const data = await firstValueFrom(observable);

      return data;
    } catch (error) {
      this.handleError('getActivities', error);
      return [];
    }
  }

  async getActivitiesByDepartment(id: string): Promise<ProcessExtract[]> {
    const url = `/api/activities/department/${id}`;

    try {
      const observable = this.http.get<ProcessExtract[]>(url);
      const data = await firstValueFrom(observable);

      return data;
    } catch (error) {
      this.handleError('getActivitiesByDepartment', error);
      return [];
    }
  }

  async getUsers(department?: string, position?: string): Promise<UserResponse[]> {
    let params = new HttpParams();

    if (department) params = params.set('department', department);
    if (position) params = params.set('position', position);

    const url = '/api/users';

    try {
      const observable = this.http.get<UserResponse[]>(url, { params });
      const data = await firstValueFrom(observable);

      return data;
    } catch (error) {
      this.handleError('getUsers', error)
      return []
    }
  }

  async getServerTime(): Promise<string> {
    const url = '/api/server/datetime';

    try {
      const observable = this.http.get<string>(url);
      const data = await firstValueFrom(observable);

      return data;
    } catch (error) {
      this.handleError('getServerTime', error)
      return ""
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
