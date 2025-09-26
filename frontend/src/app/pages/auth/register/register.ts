import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AuthService } from '../../../services/auth-service';
import { Router } from '@angular/router';
improt {MaterialModule} from '../../../material/material.module';
import { AppModule } from 'src/app/app.module';   


@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register {
  registerForm: FormGroup;
  roles = ['user', 'admin'];

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.registerForm = this.fb.group({
      name: [''],
      email: [''],
      password: [''],
      role: ['user'],
    });
  }

  onSubmit() {
    this.authService.register(this.registerForm.value).subscribe({
      next: (res) => {
        this.authService.showSuccess('Registration successful. Please log in.');
        this.router.navigate(['/login']);
      },
      error: () => {
        this.authService.showError('Registration failed');
      },
    });
  }
}
