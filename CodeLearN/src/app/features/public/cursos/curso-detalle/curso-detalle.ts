import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { CommonModule, CurrencyPipe} from '@angular/common';
import { CourseService } from '../../../../core/services/course-service'; // Importamos el servicio para obtener los datos
import { Course } from '../../../../core/models/interfaces/course-interface'; // Importamos la interfaz del curso
import { LessonInterface } from '../../../../core/models/interfaces/lesson-interface'; // Importamos la interfaz de las lecciones
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser'; // Para mostrar el video de YouTube sin problemas de seguridad
import { RouterLink } from '@angular/router'; 

@Component({
  selector: 'app-curso-detalle',
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './curso-detalle.html',
  styleUrl: './curso-detalle.css',
})
export class CursoDetalle implements OnInit {
  private route = inject(ActivatedRoute);
  private courseService = inject(CourseService);
  private sanitizer = inject(DomSanitizer);
  private cdr = inject(ChangeDetectorRef);

  course: Course | undefined;
  lecciones: LessonInterface[] = [];
  videoSeguro: SafeResourceUrl | undefined;

  ngOnInit(): void {
  // Escuchamos la URL y los parámetros de consulta (?origen=papelera)
  this.route.paramMap.subscribe((params) => {
    const id = params.get('id');
    // Leemos si existe el parámetro 'origen'
    const origen = this.route.snapshot.queryParamMap.get('origen');

    if (id) {
      if (origen === 'papelera') {
        // Si venimos de papelera, vamos directos al grano
        this.cargarDesdePapelera(id);
      } else {
        // Si no, carga normal
        this.cargarDesdeCatalogo(id);
      }
    }
  });
}

cargarDesdeCatalogo(id: string | number) {
  this.courseService.obtenerCursoPorId(id).subscribe((data) => {
    this.course = data;
    this.finalizarCarga(id);
  });
}

cargarDesdePapelera(id: string | number) {
  this.courseService.obtenerCursoDePapeleraPorId(id).subscribe((data) => {
    this.course = data;
    this.finalizarCarga(id);
  });
}

  finalizarCarga(id: string | number) {
  if (this.course?.videoPreviewId) {
    this.videoSeguro = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${this.course.videoPreviewId}`
    );
  }
  this.courseService.obtenerLeccionesPorCursoId(id).subscribe(data => {
    this.lecciones = data;
    this.cdr.detectChanges();
  });
  this.cdr.detectChanges();
}
}
