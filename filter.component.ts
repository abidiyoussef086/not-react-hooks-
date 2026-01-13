import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface FilterCriteria {
  title: string;
  minRating: number;
}

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="filter-container">
      <h3>Filter Movies</h3>
      <div class="filter-group">
        <label for="title">Search by Title:</label>
        <input 
          type="text" 
          id="title"
          [(ngModel)]="filterCriteria.title"
          (ngModelChange)="onFilterChange()"
          placeholder="Enter movie title..."
          class="filter-input"
        >
      </div>
      
      <div class="filter-group">
        <label for="rating">Minimum Rating: {{ filterCriteria.minRating }}</label>
        <input 
          type="range" 
          id="rating"
          [(ngModel)]="filterCriteria.minRating"
          (ngModelChange)="onFilterChange()"
          min="0"
          max="10"
          step="0.1"
          class="filter-slider"
        >
      </div>

      <button (click)="resetFilters()" class="reset-btn">Reset Filters</button>
    </div>
  `,
  styles: [`
    .filter-container {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      margin-bottom: 24px;
    }

    h3 {
      margin-top: 0;
      color: #2c3e50;
    }

    .filter-group {
      margin-bottom: 16px;
    }

    label {
      display: block;
      margin-bottom: 8px;
      color: #555;
      font-weight: 500;
    }

    .filter-input {
      width: 100%;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      box-sizing: border-box;
    }

    .filter-input:focus {
      outline: none;
      border-color: #3498db;
    }

    .filter-slider {
      width: 100%;
      cursor: pointer;
    }

    .reset-btn {
      background-color: #95a5a6;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      width: 100%;
    }

    .reset-btn:hover {
      background-color: #7f8c8d;
    }
  `]
})
export class FilterComponent {
  // Component state (similar to useState)
  filterCriteria: FilterCriteria = {
    title: '',
    minRating: 0
  };

  // Event emitter (similar to callback props)
  @Output() filterChange = new EventEmitter<FilterCriteria>();

  onFilterChange(): void {
    this.filterChange.emit(this.filterCriteria);
  }

  resetFilters(): void {
    this.filterCriteria = {
      title: '',
      minRating: 0
    };
    this.onFilterChange();
  }
}