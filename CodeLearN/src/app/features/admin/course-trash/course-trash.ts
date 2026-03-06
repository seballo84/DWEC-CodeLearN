import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../../core/services/course-service';
import { Course } from '../../../core/models/interfaces/course-interface';


@Component({
  selector: 'app-course-trash',
  imports: [CommonModule, RouterLink],
  templateUrl: './course-trash.html',
  styleUrl: './course-trash.css',
})
export class CourseTrash implements OnInit {
  private courseService = inject(CourseService);
  private cdr = inject(ChangeDetectorRef);

  deletedCourses: Course[] = [];

  ngOnInit(): void {
    this.cargarPapelera();
  }

  cargarPapelera() {
    this.courseService.obtenerPapelera().subscribe((data) => {
      this.deletedCourses = data;
      this.cdr.detectChanges();
    });
  }

  restaurarCurso(curso: Course) {
    this.courseService.restaurarCurso(curso).subscribe(() => {
      this.cargarPapelera();
      this.cdr.detectChanges();
    });
  }

  borrarDefinitivo(curso: Course) {
    const confirmacion = confirm('¿Seguro que quieres eliminar este curso de forma permanente?');
    if (confirmacion) {
      this.courseService.eliminarDefinitivo(curso.id).subscribe(() => {
        this.cargarPapelera();
        this.cdr.detectChanges();
      });
    }
  }

}
