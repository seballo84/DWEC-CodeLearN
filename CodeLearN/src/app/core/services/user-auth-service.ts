import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { UserInterface } from '../models/interfaces/user-interface';
@Injectable({
  providedIn: 'root',
})
export class UserAuthService {
  private http = inject(HttpClient);
  private baseUrl = 'http://codelearn.sergiobavierallopez.es:3000';

  login(email: string, password: string): Observable<UserInterface | null> {
    return this.http
      .get<UserInterface[]>(`${this.baseUrl}/usuarios?email=${email}&password=${password}`)
      .pipe(
        map((usuarios) => {
          if (usuarios.length > 0) {
            const usuarioEncontrado = usuarios[0];
            localStorage.setItem('usuario_logeado', JSON.stringify(usuarioEncontrado));
            return usuarioEncontrado;
          }
          return null;
        }),
      );
  }

  registro(nuevoUsuario: UserInterface): Observable<UserInterface> {
    return this.http.post<UserInterface>(`${this.baseUrl}/usuarios`, nuevoUsuario);
  }

  logout() {
    localStorage.removeItem('usuario_logeado');
  }

  getUsuarioLogeado(): UserInterface | null {
    const userStr = localStorage.getItem('usuario_logeado');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  }
}
