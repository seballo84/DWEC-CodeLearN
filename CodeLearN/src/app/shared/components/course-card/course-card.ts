import { Component, Input } from '@angular/core';
import { CommonModule, CurrencyPipe  } from '@angular/common';
import { Course } from '../../../core/models/interfaces/course-interface';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-course-card',
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './course-card.html',
  styleUrl: './course-card.css',
})
export class CourseCard {
  @Input() course!: Course; 
}
