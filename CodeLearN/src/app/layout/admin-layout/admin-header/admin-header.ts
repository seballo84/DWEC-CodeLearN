import { Component, inject } from '@angular/core';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-admin-header',
  imports: [RouterLink],
  templateUrl: './admin-header.html',
  styleUrl: './admin-header.css',
})
export class AdminHeader {
  private router = inject(Router);

  paginaActual: string = '';

constructor() {
    // Escuchamos cada vez que la URL cambia
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      const url = event.urlAfterRedirects;
      this.paginaActual = this.obtenerNombrePagina(url);
    });
  }

  // Un "traductor" de URLs a textos bonitos
  obtenerNombrePagina(url: string): string {
   
    if (url.includes('/cursos')) return 'Gestión de Cursos';
    if (url.includes('/cursos/nuevo')) return 'Nuevo Curso';
    if (url.includes('/cursos/editar')) return 'Editar Curso';
    if (url.includes('/usuarios')) return 'Usuarios Registrados';
    if (url.includes('/calendario')) return 'Calendario Académico';
    if(url.includes('/papelera')) return 'Papelera de Cursos';
    return 'Dashboard';
  }
}