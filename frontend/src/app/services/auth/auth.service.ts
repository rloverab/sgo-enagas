import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user: {
    id: string;
    email: string;
    first_name: string;
    last_name_1: string;
    // añade otros campos que devuelva tu API
  };
}

export interface UserResponse {
  email: string;
  name1?: string;
  name2?: string;
  lastName1?: string;
  lastName2?: string;
  assignment?: string;
  role?: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name1: string;
  name2: string;
  lastName1: string;
  lastName2: string;
  docId: string;
  birthdate: Date;
  assignment: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = "http://127.0.0.1:8000";

  private _isLoggedIn = new BehaviorSubject<boolean>(this.hasToken());
  public readonly isLoggedIn$ = this._isLoggedIn.asObservable() // Por convención, las variables Observables llevan el símbolo $ al final

  constructor() {}

  async register(registerData: RegisterRequest) {
    const url = `${this.API_URL}/auth/register`;
    // const body = JSON.stringify({ email, password })
    const body = JSON.stringify(registerData)

    try{
      const response = await fetch(url, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body
      });

      if (!response.ok) {
        const error = await response
        .json()
        .catch(() => ({ detail: 'Error desconocido'}));
        throw new Error(error.detail || 'Credenciales incorrectas')
      }

      const data: UserResponse = await response.json()

      // // Guardar tokens y usuario en LocalStorage (solo por desarrollo, luego sera algo mejor)
      // localStorage.setItem('access_token', data.access_token);
      // localStorage.setItem('refresh_token', data.refresh_token);
      // localStorage.setItem('user', JSON.stringify(data.user));

      // this._isLoggedIn.next(true)
      return data
    }catch(error){
      console.log('Register failed:', error);
      return null;
    }
  }

  async login(email: string, password: string) {
    const url = `${this.API_URL}/auth/login`;
    const body = JSON.stringify({ email, password })

    try{
      const response = await fetch(url, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body
      });

      if (!response.ok) {
        const error = await response
        .json()
        .catch(() => ({ detail: 'Error desconocido'}));
        throw new Error(error.detail || 'Credenciales incorrectas')
      }

      const data: LoginResponse = await response.json()

      // Guardar tokens y usuario en LocalStorage (solo por desarrollo, luego sera algo mejor)
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);
      localStorage.setItem('user', JSON.stringify(data.user));

      this._isLoggedIn.next(true)
      return data
    }catch(error){
      console.log('Login failed:', error);
      return null;
    }

    // if (email && password) {
    //   localStorage.setItem('auth_token', 'fake-jwt-token');
    //   this._isLoggedIn.next(true)
    // }
  }

  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    this._isLoggedIn.next(false)
  }

  // Métodos de utilidad
  private hasToken(): boolean{
    const token = localStorage.getItem('access_token');
    // return !!localStorage.getItem('auth_token'); // El uso de la doble negación es para convertir cualquier valor a su equivalente booleana
    if (!token) {
      return false;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 > Date.now()
    }catch(error){
      return false
    }
  }

  // Opcional: Método síncrono para guards
  isLoggedIn(): boolean {
    return this.hasToken()
  }

  getUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  getAccessToken(): string | null {
    return localStorage.getItem('access_token');
  }

  // private async fetch(request: Request): Promise<any> {
  //   try {
  //     const response = await fetch(request);

  //     if ([200, 401].includes(response.status)) {
  //       return response.json()
  //     } else {
  //       console.log(response.status)
  //       console.log(response.json())
  //       throw new Error("¡Algo anda mal en el servidor API!")
  //     }
  //   } catch (error) {
  //     console.error(error)
  //   }
  // }
}
