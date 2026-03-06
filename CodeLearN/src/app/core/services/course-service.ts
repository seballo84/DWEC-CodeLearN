import { Injectable, inject } from '@angular/core';
import { Course } from '../models/interfaces/course-interface';
import { LessonInterface } from '../models/interfaces/lesson-interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root', // Esto hace que el servicio esté disponible en toda la app
})
export class CourseService {
  private http = inject(HttpClient); // Inyectamos el motor de peticiones

  private baseUrl = 'http://codelearn.sergiobavierallopez.es:3000';

  // Obtener todos los cursos del db.json
  obtenerCursos(): Observable<Course[]> {
    return this.http.get<Course[]>(`${this.baseUrl}/cursos`);
  }

  // Método para obtener solo los MEJOR VALORADOS (p.ej. más de 4.7)
  obtenerTopRatedCursos(): Observable<Course[]> {
    // Pedimos al servidor: "dame los cursos donde el rating sea mayor o igual (_gte) a 4.8"
    return this.http.get<Course[]>(`${this.baseUrl}/cursos?rating_gte=4.8`);
  }

  //Obtener un solo curso por ID (para la página de detalle)
  obtenerCursoPorId(id: number | string): Observable<Course> {
    return this.http.get<Course>(`${this.baseUrl}/cursos/${id}`);
  }

  // Obtener lecciones de un curso (Relación B que elegimos)
  obtenerLeccionesPorCursoId(courseId: number | string): Observable<LessonInterface[]> {
    // Esto pide al servidor: "dame lecciones donde courseId sea X"
    return this.http.get<LessonInterface[]>(`${this.baseUrl}/lecciones?courseId=${courseId}`);
  }

  //Método para crear un nuevo curso (usado en el admin)
  crearCurso(nuevoCurso: Course): Observable<Course> {
    return this.http.post<Course>(`${this.baseUrl}/cursos`, nuevoCurso);
  }

  modificarCurso(curso: Course): Observable<Course> {
    return this.http.put<Course>(`${this.baseUrl}/cursos/${curso.id}`, curso);
  }

  // Mover a la papelera
  // Primero lo enviamos a la tabla 'papelera' y luego lo borramos de 'cursos'
  eliminarCurso(course: Course): Observable<any> {
    this.http.post(`${this.baseUrl}/papelera`, course).subscribe(); // Guarda copia en papelera
    return this.http.delete(`${this.baseUrl}/cursos/${course.id}`); // Borra del catálogo de cursos
  }
  // Obtener los cursos que están en el cajón de papelera
  obtenerPapelera(): Observable<Course[]> {
    return this.http.get<Course[]>(`${this.baseUrl}/papelera`);
  }

  obtenerCursoDePapeleraPorId(id: string | number): Observable<Course> {
  return this.http.get<Course>(`${this.baseUrl}/papelera/${id}`);
}

  // Restaurar: Lo sacamos de papelera y lo volvemos a meter en cursos
  restaurarCurso(curso: Course): Observable<any> {
    // 1. Lo volvemos a meter en cursos
    this.http.post(`${this.baseUrl}/cursos`, curso).subscribe();
    // 2. Lo borramos de la papelera
    return this.http.delete(`${this.baseUrl}/papelera/${curso.id}`);
  }

  // Borrado definitivo (vaciar papelera)
  eliminarDefinitivo(id: number | string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/papelera/${id}`);
  }
}
