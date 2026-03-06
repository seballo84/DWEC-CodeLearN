import { Component } from '@angular/core';
import { HeroSection } from '../../../shared/components/hero-section/hero-section'; 
import { BestRatedCourses } from '../../../shared/components/best-rated-courses/best-rated-courses';
import { KnowMore } from '../../../shared/components/know-more/know-more';

@Component({
  selector: 'app-home',
  imports: [HeroSection, BestRatedCourses, KnowMore],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
