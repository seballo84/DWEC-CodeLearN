import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../../core/services/course-service';
import { Course } from '../../../core/models/interfaces/course-interface';
import { SearchBox } from '../../../shared/components/search-box/search-box';

@Component({
  selector: 'app-courses-management',
  standalone: true,
  imports: [CommonModule, RouterLink, SearchBox, CurrencyPipe],
  templateUrl: './courses-management.html',
})
export class CoursesManagement implements OnInit {
  private courseService = inject(CourseService);
    private cdr = inject(ChangeDetectorRef);


  allCourses: Course[] = []; // La fuente original
  filteredCourses: Course[] = []; // La que filtramos y dibujamos

// hay que cargar los cursos al inicio de la pagina
  ngOnInit() {
    this.cargarCursos(); 
  }

  // Nueva función para carga de datos
  cargarCursos() {
    this.courseService.obtenerCursos().subscribe((data) => {
      this.allCourses = data;
      this.filteredCourses = data;
      this.cdr.detectChanges();
    });
  }

  onSearch(term: string) {
    this.filteredCourses = this.allCourses.filter(
      (course) =>
        course.title.toLowerCase().includes(term.toLowerCase()) ||
        course.category.toLowerCase().includes(term.toLowerCase()),
    );
  }

  moverPapeleraCurso(course: Course) {
    const confirmacion = confirm('¿Seguro que quieres mover este curso a la papelera?');
    if (confirmacion) {
      
      this.courseService.eliminarCurso(course).subscribe(() => {
        this.cargarCursos();
        console.log('Curso movido a la papelera en db.json');
      });
    }
  }

  
}
