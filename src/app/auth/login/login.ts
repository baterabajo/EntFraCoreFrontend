import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginComponent {
  private fb = inject(FormBuilder);

  private authService = inject(AuthService);
  private router = inject(Router);

  hidePassword = signal(true);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  login(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const request = this.loginForm.getRawValue();

    this.authService
      .login({
        email: request.email!,
        password: request.password!,
      })
      .subscribe({
        next: (response) => {
          // Guardar JWT
          sessionStorage.setItem('token', response.token);

          // Guardar nombre
          sessionStorage.setItem('name', response.name);

          // Ir a facturas
          this.router.navigate(['/invoices']);
        },
        error: (err) => {
          console.error('Error de login:', err);
          alert('Usuario o contraseña incorrectos');
        },
      });
  }
}
