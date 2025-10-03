import { Injectable } from '@angular/core';
import { GoFormOptions01 } from '../models/go-form-options-01';
import { Session } from '../models/session';
import { GoForm01 } from '../models/go-form-01';
import { GauFormOptions01 } from '../models/gau-form-options-01';
import { BaseForm } from '../models/base-form';
import { GauPH } from '../models/gau-ph';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // private url = "http://192.168.1.211:8000";
  private url = "http://localhost:8000";

  private filterAtributes(object: any, prefixes: string[]){
    if(prefixes.length > 0){
      return Object.fromEntries(
        Object
        .entries(object)
        .filter(([key, value]) => {
          return prefixes.some(prefix => key.startsWith(prefix))
        })
      );
    }else{
      return object
    }
  }

  private async fetch(request: Request): Promise<any> {
    try{      
      const response = await fetch(request);      

      if ([200, 401].includes(response.status)) {
        return response.json()
      } else {      
        console.log(response.status)
        console.log(response.json())
        throw new Error("¡Algo anda mal en el servidor API!")
      }
    }catch(error){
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
    const r = this.filterAtributes(data,prefixes)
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
  async getForm(data: BaseForm): Promise<any>{    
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
}
