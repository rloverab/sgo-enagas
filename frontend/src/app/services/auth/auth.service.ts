import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, first, firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  user: {
    // id: string;
    email: string;
    name1: string;
    name2: string;
    lastName1: string;
    lastName2: string;
    department: string;
    role: string;
    // añade otros campos que devuelva tu API
  };
}

export interface UserResponse {
  email: string;
  name1?: string;
  name2?: string;
  lastName1?: string;
  lastName2?: string;
  department?: string;
  position?: string;
  role?: string;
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
  department?: string;
  function?: string;
  sex?: string;
  role?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient)
  // private readonly API_URL = "http://127.0.0.1:8000";
  // private readonly API_URL = "http://sgo.enagas.gob.ve";
  private readonly API_URL = environment.apiUrl;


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
    console.log(this.API_URL)
  }

  private loadUserFromStorage(): UserResponse | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  async register(registerData: RegisterRequest) {
    const url = `${this.API_URL}/auth/register`;

    // console.log(JSON.stringify(registerData))

    const response = await fetch(url, {
      method: 'POST',
      mode: 'cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registerData)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ detail: 'Error desconocido' }));
      throw new Error(errorData.detail || 'Error al registrar el usuario')
    }

    return await response.json()
  }

  async login(email: string, password: string) {
    const url = `${this.API_URL}/auth/login`;

    const observable = this.http.post<LoginResponse>(url, {email, password});

    try{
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

  async loginOld(email: string, password: string) {
    const url = `${this.API_URL}/auth/login`;
    // const body = JSON.stringify({ email, password })

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        const error = await response
          .json()
          .catch(() => ({ detail: 'Error desconocido' }));
        throw new Error(error.detail || 'Credenciales incorrectas')
      }

      const data: LoginResponse = await response.json()

      // Guardar tokens y usuario en LocalStorage (solo por desarrollo, luego sera algo mejor)
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      localStorage.setItem('user', JSON.stringify(data.user));

      this._user.next(data.user)
      this._isLoggedIn.next(true)
      return data
    } catch (error) {
      console.log('Login failed:', error);
      throw error
    }

    // if (email && password) {
    //   localStorage.setItem('auth_token', 'fake-jwt-token');
    //   this._isLoggedIn.next(true)
    // }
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
        this.http.post<{ accessToken: string }>(`${this.API_URL}/auth/refresh`, {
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
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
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
