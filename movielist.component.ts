import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie.model';
import { MovieCardComponent } from '../movie-card/movie-card.component';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, MovieCardComponent],
  template: `
    <div class="movie-list">
      <h2>Movies Collection</h2>
      
      <div *ngIf="movies.length === 0" class="no-movies">
        <p>No movies found. Try adjusting your filters or add a new movie!</p>
      </div>

      <div class="movie-grid">
        <app-movie-card 
          *ngFor="let movie of movies"
          [movie]="movie"
          (delete)="handleDelete($event)"
        ></app-movie-card>
      </div>
    </div>
  `,
  styles: [`
    .movie-list {
      width: 100%;
    }

    h2 {
      color: #2c3e50;
      margin-bottom: 24px;
    }

    .movie-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
    }

    .no-movies {
      text-align: center;
      padding: 48px 24px;
      background: white;
      border-radius: 8px;
      color: #7f8c8d;
    }

    @media (max-width: 768px) {
      .movie-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class MovieListComponent {
  @Input() movies: Movie[] = [];

  constructor(private movieService: MovieService) {}

  handleDelete(id: string): void {
    this.movieService.deleteMovie(id);
  }
}