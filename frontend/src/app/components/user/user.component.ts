import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-user',
  providers: [provideNativeDateAdapter()],
  imports: [
    MatDividerModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule
  ],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  form: FormGroup = new FormGroup({
    name1: new FormControl(null, [Validators.required]),
    name2: new FormControl(null, []),
    lastName1: new FormControl(null, [Validators.required]),
    lastName2: new FormControl(null, []),
    docId: new FormControl(null, [Validators.required]),
    sex: new FormControl(null, [Validators.required]),
    fechaNacimiento: new FormControl(null, [Validators.required]),
    email: new FormControl(null, [Validators.required, Validators.email])
  })

}
