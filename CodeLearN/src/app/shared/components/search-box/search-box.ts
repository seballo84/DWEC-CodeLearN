import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-box',
  imports: [CommonModule, FormsModule],
  templateUrl: './search-box.html',
  styleUrl: './search-box.css'
})
export class SearchBox {
  // Con este Input sabremos si mostrar sugerencias (Navbar) o no (Página Cursos)
  @Input() mode: 'navbar' | 'page' = 'page';
  @Input() placeholder: string = 'Buscar cursos...';

  // Con este Output avisamos a la página de Cursos para que filtre la rejilla
  @Output() searchEvent = new EventEmitter<string>();

  searchTerm: string = '';

  onSearch() {
    // Emitimos el texto para que el padre (Cursos) lo use
    this.searchEvent.emit(this.searchTerm);
  }
}