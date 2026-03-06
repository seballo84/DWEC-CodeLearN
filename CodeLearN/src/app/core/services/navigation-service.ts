import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  private lastValidUrl: string = '/'; // Por defecto la home

  constructor(private router: Router) {
    // Escuchamos cada vez que el usuario cambia de página
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      const url = event.urlAfterRedirects;
      
      // Si la página NO es login ni registro, la guardamos como "última válida"
      if (!url.includes('/login') && !url.includes('/registro')) {
        this.lastValidUrl = url;
      }
    });
  }

  // Función para cerrar el formulario y volver a la última página de contenido
  closeAuth() {
    this.router.navigateByUrl(this.lastValidUrl);
  }
}