import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  fb = inject(FormBuilder);

  auth = inject(AuthService);

  router = inject(Router);

  error = '';

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  login() {
    if (this.form.invalid) return;

    const { email, password } = this.form.getRawValue();

    this.auth.login(email!, password!).subscribe((success) => {
      if (!success) {
        this.error = 'Invalid Credentials';
        return;
      }

      if (this.auth.role() === 'admin') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/shop']);
      }
    });
  }
  fillAdmin() {
    this.form.patchValue({
      email: 'admin1@test.com',
      password: 'admin123',
    });
  }

  fillUser() {
    this.form.patchValue({
      email: 'user1@test.com',
      password: 'user123',
    });
  }
}
