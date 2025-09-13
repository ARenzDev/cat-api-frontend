
import { Component } from '@angular/core';
import { UserAuthService } from '../../../services/users/user-auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-login',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './user-login.component.html',
  styleUrls: ['./user-login.component.scss'],
})
export class UserLoginComponent {
  username: string = '';
  password: string = '';
  loginError: string = '';

  constructor(private authService: UserAuthService, private router: Router) { }

  login(): void {
    this.loginError = '';
    if (!this.username || !this.password) {
      this.loginError = 'Usuario y contraseña son requeridos.';
      return;
    }
    this.authService.login(this.username, this.password).subscribe(
      (response: any) => {
        console.log('Usuario autenticado:', response);
        this.authService.setCurrentUser(response);
        this.router.navigate(['/user-info']);
      },
      (error: any) => {
        console.error('Error de autenticación:', error);
        this.loginError = 'Credenciales incorrectas o error de conexión.';
      }
    );
  }

  goToRegister(): void {
    this.router.navigate(['/register']);
  }
}
