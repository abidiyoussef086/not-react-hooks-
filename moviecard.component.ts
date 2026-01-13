import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie.model';
@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="movie-card">
      <img [src]="movie.posterURL" [alt]="movie.title" class="movie-poster">
      <div class="movie-info">
        <h3 class="movie-title">{{ movie.title }}</h3>
        <div class="movie-rating">⭐ {{ movie.rating }}/10</div>
        <p class="movie-description">{{ movie.description }}</p>
        <button class="delete-btn" (click)="onDelete()">Delete</button>
      </div>
    </div>
  `,
  styles: [`
    .movie-card {
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .movie-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    }

    .movie-poster {
      width: 100%;
      height: 300px;
      object-fit: cover;
    }

    .movie-info {
      padding: 16px;
    }

    .movie-title {
      margin: 0 0 8px 0;
      font-size: 1.25rem;
      color: #333;
    }

    .movie-rating {
      color: #f39c12;
      font-weight: bold;
      margin-bottom: 8px;
    }

    .movie-description {
      color: #666;
      font-size: 0.9rem;
      line-height: 1.5;
      margin-bottom: 12px;
    }

    .delete-btn {
      background-color: #e74c3c;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.9rem;
    }

    .delete-btn:hover {
      background-color: #c0392b;
    }
  `]
})
export class MovieCardComponent {
  // Similar to props in React
  @Input() movie!: Movie;
  
  // Similar to callback props in React
  @Output() delete = new EventEmitter<string>();

  onDelete(): void {
    this.delete.emit(this.movie.id);
  }
}