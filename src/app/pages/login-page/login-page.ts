import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth';
import { Router } from '@angular/router';
import { JsonPipe } from '@angular/common';
import { AuthApiService } from '../../core/services/api/auth-api';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private authApiService = inject(AuthApiService);
  private router = inject(Router);

  isLoading = signal(false);
  errorMessage = signal('');

  loginForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(6)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  async submit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      const response = await firstValueFrom(
        this.authApiService.login({
          username: this.loginForm.value.username!,
          password: this.loginForm.value.password!,
        }),
      );
      this.authService.login(response.token);
      await this.router.navigate(['/dashboard']);
    } catch (error) {
      this.errorMessage.set('Credenciales inválidas');
    } finally {
      this.isLoading.set(false);
    }
  }
}
