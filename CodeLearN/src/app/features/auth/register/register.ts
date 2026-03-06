import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NavigationService } from '../../../core/services/navigation-service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private navService: NavigationService,
  ) {
    this.registerForm = this.fb.group(
      {
        nombre: ['', [Validators.required, Validators.minLength(2)]],
        apellidos: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', [Validators.required]],
      },
      {
        validators: [this.passwordMatchValidator],
      },
    );
  }

  // Validador para que las contraseñas coincidan
  passwordMatchValidator(g: AbstractControl): ValidationErrors | null {
    const pass = g.get('password')?.value;
    const confirmPass = g.get('confirmPassword')?.value;

    // Si son iguales, todo ok (null). Si no, mandamos error 'mismatch'
    return pass === confirmPass ? null : { mismatch: true };
  }

  enviarDatos() {
    if (this.registerForm.valid) {
      console.log('¡Formulario enviado con éxito!', this.registerForm.value);
      
    } else {
      console.log('El formulario contiene errores');
      // Marcamos todo como tocado para que el usuario vea qué falló
      this.registerForm.markAllAsTouched();
    }
  }
  // Lógica para cerrar el formulario y volver a la última página válida
  cerrarYVolver() {
    this.navService.closeAuth(); 
  }
}
