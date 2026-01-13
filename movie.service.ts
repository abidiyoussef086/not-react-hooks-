import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Movie } from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private moviesSubject = new BehaviorSubject<Movie[]>([
    {
      id: '1',
      title: 'The Shawshank Redemption',
      description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
      imgsrc: 'images.jpg',
      rating: 9.3
    },
    {
      id: '2',
      title: 'The Dark Knight',
      description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.',
      imgsrc: 'batman.jpg',
      rating: 9.0
    },
    {
      id: '3',
      title: 'Inception',
      description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.',
      imgsrc: 'inception.jpg',
      rating: 8.8
    }
  ]);

  movies$: Observable<Movie[]> = this.moviesSubject.asObservable();

  constructor() { }

  getMovies(): Movie[] {
    return this.moviesSubject.value;
  }

  addMovie(movie: Omit<Movie, 'id'>): void {
    const newMovie: Movie = {
      ...movie,
      id: Date.now().toString()
    };
    const currentMovies = this.moviesSubject.value;
    this.moviesSubject.next([...currentMovies, newMovie]);
  }

  deleteMovie(id: string): void {
    const currentMovies = this.moviesSubject.value;
    this.moviesSubject.next(currentMovies.filter(m => m.id !== id));
  }
}

