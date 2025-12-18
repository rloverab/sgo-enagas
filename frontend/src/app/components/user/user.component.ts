import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { SharedOptionsService } from '../../services/shared-options.service';
import { KeyValue } from '../../models/key-value';
import { MatButtonModule } from '@angular/material/button';
import { AuthService, RegisterRequest } from '../../services/auth/auth.service';

@Component({
  selector: 'app-user',
  providers: [provideNativeDateAdapter()],
  imports: [
    MatDividerModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatButtonModule
  ],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  private readonly sharedOptionsService = inject(SharedOptionsService)
  private readonly authService = inject(AuthService)
  dependencias: KeyValue[] = []
  form: FormGroup = new FormGroup({
    name1: new FormControl(null, [Validators.required]),
    name2: new FormControl(null, []),
    lastName1: new FormControl(null, [Validators.required]),
    lastName2: new FormControl(null, []),
    docId: new FormControl(null, [Validators.required]),
    sex: new FormControl(null, [Validators.required]),
    birthdate: new FormControl(null, [Validators.required]),
    email: new FormControl(null, [Validators.required, Validators.email]),
    assignment: new FormControl(null, [Validators.required]),
    password: new FormControl(null, [Validators.required]),
    confirmPassword: new FormControl({value: null, disabled: true}, [Validators.required]),
  })

  ngOnInit(){
    this.dependencias = this.sharedOptionsService.dependencias
  }

  register(){
    let registerData: RegisterRequest = {}
    const keys = Object.keys(this.form.controls)

    keys.forEach((key) => {
      
    })
    
    
    // this.authService.register()
  }

}
