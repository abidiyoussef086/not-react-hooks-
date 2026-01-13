// src/app/components/add-movie/add-movie.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-add-movie',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="add-movie-container">
      <h3>Add New Movie</h3>
      <form (ngSubmit)="onSubmit()" #movieForm="ngForm">
        <div class="form-group">
          <label for="title">Title *</label>
          <input 
            type="text" 
            id="title"
            name="title"
            [(ngModel)]="newMovie.title"
            required
            class="form-input"
            placeholder="Enter movie title"
          >
        </div>

        <div class="form-group">
          <label for="description">Description *</label>
          <textarea 
            id="description"
            name="description"
            [(ngModel)]="newMovie.description"
            required
            rows="4"
            class="form-input"
            placeholder="Enter movie description"
          ></textarea>
        </div>

        <div class="form-group">
          <label for="posterURL">Poster URL *</label>
          <input 
            type="url" 
            id="posterURL"
            name="posterURL"
            [(ngModel)]="newMovie.posterURL"
            required
            class="form-input"
            placeholder="Enter poster image URL"
          >
        </div>

        <div class="form-group">
          <label for="rating">Rating (0-10) *</label>
          <input 
            type="number" 
            id="rating"
            name="rating"
            [(ngModel)]="newMovie.rating"
            required
            min="0"
            max="10"
            step="0.1"
            class="form-input"
            placeholder="Enter rating"
          >
        </div>

        <button 
          type="submit" 
          [disabled]="!movieForm.valid"
          class="submit-btn"
        >
          Add Movie
        </button>
      </form>

      <div *ngIf="showSuccess" class="success-message">
        Movie added successfully!
      </div>
    </div>
  `,
  styles: [`
    .add-movie-container {
      background: white;
      padding: 24px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      margin-bottom: 24px;
    }

    h3 {
      margin-top: 0;
      color: #2c3e50;
    }

    .form-group {
      margin-bottom: 16px;
    }

    label {
      display: block;
      margin-bottom: 8px;
      color: #555;
      font-weight: 500;
    }

    .form-input {
      width: 100%;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      box-sizing: border-box;
      font-family: inherit;
    }

    .form-input:focus {
      outline: none;
      border-color: #3498db;
    }

    textarea.form-input {
      resize: vertical;
    }

    .submit-btn {
      background-color: #27ae60;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      width: 100%;
      transition: background-color 0.2s;
    }

    .submit-btn:hover:not(:disabled) {
      background-color: #229954;
    }

    .submit-btn:disabled {
      background-color: #95a5a6;
      cursor: not-allowed;
    }

    .success-message {
      margin-top: 16px;
      padding: 12px;
      background-color: #d4edda;
      border: 1px solid #c3e6cb;
      color: #155724;
      border-radius: 4px;
      text-align: center;
    }
  `]
})
export class AddMovieComponent {
  // Component state (similar to useState)
  newMovie = {
    title: '',
    description: '',
    posterURL: '',
    rating: 0
  };

  showSuccess = false;

  // Dependency injection (similar to useContext)
  constructor(private movieService: MovieService) {}

  onSubmit(): void {
    this.movieService.addMovie(this.newMovie);
    
    // Reset form
    this.newMovie = {
      title: '',
      description: '',
      posterURL: '',
      rating: 0
    };

    // Show success message
    this.showSuccess = true;
    
    // Hide success message after 3 seconds (similar to useEffect with cleanup)
    setTimeout(() => {
      this.showSuccess = false;
    }, 3000);
  }
}