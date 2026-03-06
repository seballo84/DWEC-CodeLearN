import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CourseCard } from '../../../shared/components/course-card/course-card';
import { Course } from '../../../core/models/interfaces/course-interface';
import { CourseService } from '../../../core/services/course-service';
import { SearchBox } from '../../../shared/components/search-box/search-box';

@Component({
  selector: 'app-cursos',
  imports: [CommonModule, CourseCard, SearchBox],
  templateUrl: './cursos.html',
  styleUrl: './cursos.css',
})
export class Cursos implements OnInit {
  private courseService = inject(CourseService);
   private cdr = inject(ChangeDetectorRef);

  allCourses: Course[] = []; // El almacén completo
  filteredCourses: Course[] = []; // Lo que se ve en pantalla

  ngOnInit() {
    // 1. Llamamos al servicio y nos SUSCRIBIMOS
    this.courseService.obtenerCursos().subscribe((data) => {
      // 2. Cuando los datos llegan, llenamos ambas listas
      this.allCourses = data;
      this.filteredCourses = [...data];
       this.cdr.detectChanges();
    });
  }

  // Esta es la función que recibe el evento del buscador
  filtrarCursos(termino: string) {
    
    if (!termino.trim()) {
      this.filteredCourses = [...this.allCourses];
      return;
    }

    const lowerTerm = termino.toLowerCase();

    // Filtramos sobre la lista completa (allCourses)
    // pero guardamos el resultado en la filtrada
    this.filteredCourses = this.allCourses.filter((curso) => {
      return (
        curso.title.toLowerCase().includes(lowerTerm) ||
        curso.category.toLowerCase().includes(lowerTerm) ||
        curso.description.toLowerCase().includes(lowerTerm)
      );
    });
  }

  resetearFiltro(buscador: SearchBox) {
    // 1. Limpiamos la variable del buscador (el texto del input)
    buscador.searchTerm = '';

    // 2. Restauramos la lista de la página
    this.filteredCourses = [...this.allCourses];
  }
}
