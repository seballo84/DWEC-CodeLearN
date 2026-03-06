import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../../../core/services/navigation-service';
import { UserAuthService } from '../../../core/services/user-auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './login.html',
})
export class Login {
  private navService = inject(NavigationService);
  private authService = inject(UserAuthService);
  private router = inject(Router);

  emailInput: string = '';
  passwordInput: string = '';
  errorLogin: boolean = false;

  cerrarYVolver() {
    this.navService.closeAuth();
  }

  entrar(event: Event) {
    event.preventDefault();

    this.authService.login(this.emailInput, this.passwordInput).subscribe((usuario) => {
      if (usuario) {
        this.errorLogin = false;

        if (usuario.role === 'admin') {
          this.router.navigate(['/admin/dashboard']);
        } else {
          this.router.navigate(['/home']);
        }
      } else {
        this.errorLogin = true;
      }
    });
  }
}