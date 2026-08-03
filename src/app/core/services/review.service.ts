import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface Review {
  id?: number;
  productId: string;
  name: string;
  rating: number;
  comment: string;
  date?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private apiUrl = environment.apiUrl;
  private http = inject(HttpClient);

  getReviews(productId: string): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.apiUrl}/reviews/${productId}`).pipe(
      catchError(() => of([]))
    );
  }

  addReview(review: Omit<Review, 'id' | 'date'>): Observable<Review> {
    return this.http.post<Review>(`${this.apiUrl}/reviews`, review);
  }
}
