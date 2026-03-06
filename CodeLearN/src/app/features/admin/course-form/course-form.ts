import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { CourseService } from '../../../core/services/course-service';
import { Course } from '../../../core/models/interfaces/course-interface';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './course-form.html',
})
export class CourseForm implements OnInit {
  private courseService = inject(CourseService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);

  modoEdicion: boolean = false;

  nuevoCurso: Course = {
    id: 0,
    title: '',
    description: '',
    price: 0,
    rating: 5,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=500',
    category: '',
    level: 'Principiante',
    videoPreviewId: '',
  };

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');

      if (id) {
        this.modoEdicion = true;

        this.courseService.obtenerCursoPorId(id).subscribe({
          next: (cursoBD) => {
            this.nuevoCurso = cursoBD;
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error('Error al cargar el curso para editar:', err);
          },
        });
      } else {
        this.modoEdicion = false;
      }
    });
  }

  guardarCurso() {
    if (this.modoEdicion) {
      this.courseService.modificarCurso(this.nuevoCurso).subscribe({
        next: (res) => {
          console.log('Curso editado con éxito', res);
          this.router.navigate(['/admin/cursos']);
        },
        error: (err) => console.error('Error al editar:', err),
      });
    } else {
      const cursoParaEnviar = { ...this.nuevoCurso };
      delete (cursoParaEnviar as any).id;

      this.courseService.crearCurso(cursoParaEnviar as Course).subscribe({
        next: (res) => {
          console.log('Curso creado con éxito', res);
          this.router.navigate(['/admin/cursos']);
        },
        error: (err) => console.error('Error al guardar:', err),
      });
    }
  }
}
