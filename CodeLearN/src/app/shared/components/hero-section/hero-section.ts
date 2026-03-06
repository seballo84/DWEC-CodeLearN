import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero-section',
  imports: [RouterLink],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection {
  irAKnowMore() {
    const element = document.getElementById('know-more-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
