import { Component, OnInit, OnDestroy } from  '@angular/core';
import { CommonModule } from  '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { Movie } from './models/movie.model';
import { MovieService } from './services/movie.service';
import { FilterComponent, FilterCriteria } from './components/filter/filter.component';
import { AddMovieComponent } from './components/add-movie/add-movie.component';
import { MovieListComponent } from './components/movie-list/movie-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    FilterComponent, 
    AddMovieComponent, 
    MovieListComponent
  ],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>🎬 My Movie Collection</h1>
        <p>Manage and discover your favorite movies</p>
      </header>

      <main class="app-main">
        <div class="sidebar">
          <app-add-movie></app-add-movie>
          <app-filter (filterChange)="handleFilterChange($event)"></app-filter>
        </div>

        <div class="content">
          <app-movie-list [movies]="filteredMovies"></app-movie-list>
        </div>
      </main>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .app-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 24px;
    }

    .app-header {
      text-align: center;
      color: white;
      margin-bottom: 32px;
    }

    .app-header h1 {
      font-size: 2.5rem;
      margin: 0 0 8px 0;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    }

    .app-header p {
      font-size: 1.1rem;
      opacity: 0.9;
      margin: 0;
    }

    .app-main {
      display: grid;
      grid-template-columns: 350px 1fr;
      gap: 24px;
      align-items: start;
    }

    .sidebar {
      display: flex;
      flex-direction: column;
      gap: 24px;
      position: sticky;
      top: 24px;
    }

    .content {
      min-height: 400px;
    }

    @media (max-width: 1024px) {
      .app-main {
        grid-template-columns: 1fr;
      }

      .sidebar {
        position: static;
      }
    }
  `]
})
export class AppComponent implements OnInit, OnDestroy {
  
  allMovies: Movie[] = [];
  filteredMovies: Movie[] = [];
  
  
  private destroy$ = new Subject<void>();

  constructor(private movieService: MovieService) {}

  
  ngOnInit(): void {

    this.movieService.movies$
      .pipe(takeUntil(this.destroy$))
      .subscribe(movies => {
        this.allMovies = movies;
        this.filteredMovies = movies;
      });
  }

  
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  handleFilterChange(criteria: FilterCriteria): void {
    this.filteredMovies = this.allMovies.filter(movie => {
      const matchesTitle = movie.title
        .toLowerCase()
        .includes(criteria.title.toLowerCase());
      const matchesRating = movie.rating >= criteria.minRating;
      
      return matchesTitle && matchesRating;
    });
  }
}