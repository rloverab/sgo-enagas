import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private authService = inject(AuthService)
  private router = inject(Router)

  // credentials = {email: '', password: ''};
  errorMessage: string | null = null;

  form = new FormGroup({
    email: new FormControl(null, [Validators.email, Validators.required]),
    password: new FormControl(null, [Validators.required])
  })

  async onLogin(): Promise<void> {
    const email = this.form.get("email")?.value
    const password = this.form.get("password")?.value

    if (email && password) {
      const result = await this.authService.login(email, password);

      if (result) {
        const redirectUrl = localStorage.getItem('redirectUrl') || '/dashboard'
        localStorage.removeItem('redirectUrl');
        this.router.navigateByUrl(redirectUrl)
      } else {
        this.errorMessage = 'Correo o constraseña incorrectos'
        console.log(this.errorMessage)
      }
    }
  }
}
