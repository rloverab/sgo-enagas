import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { Department } from '../../interfaces/department';
import { Position } from '../../interfaces/position';

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  user: UserResponse;
  // user: {
  //   // id: string;
  //   email: string;
  //   name1: string;
  //   name2: string;
  //   lastName1: string;
  //   lastName2: string;
  //   department: string;
  //   position: string;
  //   role: string;
  //   // añade otros campos que devuelva tu API
  // };
}

export interface UserResponse {
  email: string;
  name1?: string;
  name2?: string;
  lastName1?: string;
  lastName2?: string;
  // department?: string;
  department?: Department;
  // position?: string;
  position?: Position;
  roles?: string[];
}

export interface RegisterRequest {
  email?: string;
  password?: string;
  name1?: string;
  name2?: string;
  lastName1?: string;
  lastName2?: string;
  docId?: string;
  birthDate?: Date | string;
  // department?: string;
  department?: Department;
  // function?: string;
  function?: Position;
  sex?: string;
  roles?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient)
  private _isLoggedIn = new BehaviorSubject<boolean>(this.hasToken());
  private _user = new BehaviorSubject<UserResponse | null>(this.loadUserFromStorage())
  public readonly user$ = this._user.asObservable();
  public readonly isLoggedIn$ = this._isLoggedIn.asObservable() // Por convención, las variables Observables llevan el símbolo $ al final

  constructor() {
    // Al iniciar, carga el usuario si existe
    const user = this.loadUserFromStorage();
    if (user && this.hasToken()) {
      this._user.next(user);
      this._isLoggedIn.next(true);
    } else {
      this._user.next(null);
      this._isLoggedIn.next(false);
    }    
  }

  private loadUserFromStorage(): UserResponse | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  async register(registerData: RegisterRequest) {
    const url = '/auth/register';

    try {
      const observable = this.http.post<UserResponse[]>(url, registerData);
      const data = await firstValueFrom(observable);

      return data;
    }catch(error){
      this.handleError('register', error)
      throw error
    }
  }

  async login(email: string, password: string) {
    const url = '/auth/login';

    try{
      const observable = this.http.post<LoginResponse>(url, {email, password});
      const data = await firstValueFrom(observable)

      // Guardar tokens y usuario en LocalStorage (solo por desarrollo, luego sera algo mejor)
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      localStorage.setItem('user', JSON.stringify(data.user));

      this._user.next(data.user)
      this._isLoggedIn.next(true)
      
      return data
    }catch(error){
      console.error('Login failed:', error);
      throw error;
    }
  }

  /**
   * Solicita un nuevo access_token usando el refresh_token guardado.
   */
  async refreshToken(): Promise<string> {
    const refreshToken = localStorage.getItem('refreshToken');
    
    if (!refreshToken) {
      throw new Error('No hay refresh token disponible');
    }

    try {
      const response = await firstValueFrom(
        this.http.post<{ accessToken: string }>('/auth/refresh', {
          refresh_token: refreshToken
        })
      );

      const newAccessToken = response.accessToken;
      
      // Actualizar el token en localStorage
      localStorage.setItem('accessToken', newAccessToken);
      
      console.log('✅ Token renovado exitosamente');
      return newAccessToken;

    } catch (error) {
      console.error('❌ Fallo al renovar token:', error);
      // Si falla la renovación (ej. refresh expirado), limpiar sesión
      this.logout(); 
      throw error;
    }
  }

  logout(): void {
    // localStorage.removeItem('accessToken');
    // localStorage.removeItem('refreshToken');
    // localStorage.removeItem('user');
    localStorage.clear()
    this._user.next(null)
    this._isLoggedIn.next(false)
    
  }

  // Métodos de utilidad
  private hasToken(): boolean {
    const token = localStorage.getItem('accessToken');
    // return !!localStorage.getItem('auth_token'); // El uso de la doble negación es para convertir cualquier valor a su equivalente booleana
    if (!token) {
      return false;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 > Date.now()
    } catch (error) {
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
    return localStorage.getItem('accessToken');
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
