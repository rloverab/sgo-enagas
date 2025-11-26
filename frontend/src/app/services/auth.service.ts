import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _isLoggedIn = new BehaviorSubject<boolean>(this.hasToken());
  public readonly isLoggedIn$ = this._isLoggedIn.asObservable() // Por convención, las variables Observables llevan el símbolo $ al final

  login(email: string, password: string) {
    if (email && password) {
      localStorage.setItem('auth_token', 'fake-jwt-token');
      this._isLoggedIn.next(true)
    }
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    this._isLoggedIn.next(false)
  }

  private hasToken(): boolean{
    return !!localStorage.getItem('auth_token'); // El uso de la doble negación es para convertir cualquier valor a su equivalente booleana
  }

  // Opcional: Método síncrono para guards
  isLoggedIn(): boolean {
    return this.hasToken()
  }
}
