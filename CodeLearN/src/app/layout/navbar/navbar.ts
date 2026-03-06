import { Component, inject, OnInit, ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router, NavigationEnd } from '@angular/router'; 
import { filter } from 'rxjs/operators'; 
import { SearchBox } from '../../shared/components/search-box/search-box';
import { CourseService } from '../../core/services/course-service';
import { Course } from '../../core/models/interfaces/course-interface';
import { UserAuthService } from '../../core/services/user-auth-service';
import { UserInterface } from '../../core/models/interfaces/user-interface';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, SearchBox],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit { 
  private courseService = inject(CourseService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private authService = inject(UserAuthService);

  sugerencias: Course[] = [];
  usuarioActual: UserInterface | null = null;

  ngOnInit() {
   
    this.usuarioActual = this.authService.getUsuarioLogeado();

   
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.usuarioActual = this.authService.getUsuarioLogeado();
      this.cdr.detectChanges();
    });
  }

 
  procesarBusqueda(termino: string) {
    if (!termino.trim()) {
      this.sugerencias = [];
      return;
    }

    this.courseService.obtenerCursos().subscribe((todos) => {
      this.sugerencias = todos
        .filter(
          (c) =>
            c.title.toLowerCase().includes(termino.toLowerCase()) ||
            c.category.toLowerCase().includes(termino.toLowerCase()),
        )
        .slice(0, 5); 

        this.cdr.detectChanges(); 
    });
  }

  irAlDetalle(id: number | string, buscador: any) {
    this.sugerencias = []; 
    buscador.searchTerm = ''; 
    this.cdr.detectChanges();
    this.router.navigate(['/curso', id]); 
  }

  cerrarSesion() {
    this.authService.logout(); 
    this.usuarioActual = null; 
    this.cdr.detectChanges(); 
    this.router.navigate(['/home']); 
  }
}