import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private authService = inject(AuthService)
  private router = inject(Router)
  private snackBar = inject(MatSnackBar);

  // credentials = {email: '', password: ''};
  errorMessage: string | null = null;

  loginForm = new FormGroup({
    loginEmail: new FormControl(null, [Validators.email, Validators.required]),
    loginPassword: new FormControl(null, [Validators.required, Validators.minLength(8)])
  })

  async onLogin(): Promise<void> {
    const email = this.loginForm.get("loginEmail")?.value
    const password = this.loginForm.get("loginPassword")?.value

    if (email && password) {
      try {
        const result = await this.authService.login(email, password);
        const redirectUrl = localStorage.getItem('redirectUrl') || '/dashboard'
        localStorage.removeItem('redirectUrl');
        this.router.navigateByUrl(redirectUrl)

      } catch (error) {
        if (error instanceof Error) {
          this.snackBar.open(`Error: credenciales inválidas`, undefined, {
            duration: 3000,
            verticalPosition: 'top'
          })
        } else {
          this.snackBar.open(
            "Ocurrió un error inesperado al iniciar sesión.", undefined, {
            duration: 3000,
            verticalPosition: 'top'
          })
        }
      }


      // const result = await this.authService.login(email, password);

      // if (result) {
      //   const redirectUrl = localStorage.getItem('redirectUrl') || '/dashboard'
      //   localStorage.removeItem('redirectUrl');
      //   this.router.navigateByUrl(redirectUrl)
      // } else {
      //   this.errorMessage = 'Correo o constraseña incorrectos'
      //   console.log(this.errorMessage)
      // }
    }
  }
}
