import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../../core/services/course-service';
import { Course } from '../../../core/models/interfaces/course-interface';
import { CourseCard } from '../course-card/course-card';


@Component({
  selector: 'app-best-rated-courses',
  imports: [RouterLink, CourseCard],
  templateUrl: './best-rated-courses.html',
  styleUrl: './best-rated-courses.css',
})
export class BestRatedCourses {
private courseService = inject(CourseService);
private changeDetector = inject(ChangeDetectorRef);

mejorValorados: Course[] = []; 

  ngOnInit(): void {
    this.courseService.obtenerTopRatedCursos().subscribe((data) => {
      this.mejorValorados = data.slice(0,3);
      this.changeDetector.detectChanges();
    });
  }
}
