import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DashboardService, UserRole } from '../../../../services/dashboard.service';
import { noWhitespaceValidator } from '../../../../validators/custom-validators';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private dashboardService = inject(DashboardService);
  private cdr = inject(ChangeDetectorRef);

  readonly isAdminAccess = this.router.url.split('?')[0] === '/acceso-interno-brigada';
  selectedRole: UserRole = this.isAdminAccess ? 'admin' : 'usuario';
  isSubmitted = false;
  loginError: string | null = null;
  isLoading = false;

  loginForm: FormGroup = this.fb.group({
    username: [this.isAdminAccess ? 'admin' : 'huesped@brigada.com', [Validators.required, Validators.minLength(3), noWhitespaceValidator()]],
    password: [this.isAdminAccess ? 'admin123' : 'user123', [Validators.required, Validators.minLength(4)]],
    rememberMe: [false]
  });

  // Getter para acceso rápido a controles desde el template
  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    this.isSubmitted = true;
    this.loginError = null;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    // Simulación de autenticación reactiva
    setTimeout(() => {
      this.dashboardService.setRole(this.selectedRole);
      this.isLoading = false;
      this.cdr.markForCheck();
      if (this.selectedRole === 'admin') {
        this.router.navigate(['/dashboard/admin/resumen']);
      } else {
        this.router.navigate(['/dashboard/usuario/resumen']);
      }
    }, 400);
  }
}
