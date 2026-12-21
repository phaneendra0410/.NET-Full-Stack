import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Show } from '../models/show.model';
import { Episode } from '../models/episode.model';
import { SearchResult } from '../models/search-result.model';

@Injectable({
  providedIn: 'root'
})
export class ShowService {

  private http = inject(HttpClient);

  private apiUrl = 'https://api.tvmaze.com';

  // Get all shows
  getAllShows(): Observable<Show[]> {
    return this.http.get<Show[]>(
      `${this.apiUrl}/shows?page=0`
    );
  }

  // Get individual show
  getShowById(id: number): Observable<Show> {
    return this.http.get<Show>(
      `${this.apiUrl}/shows/${id}`
    );
  }

  // Search shows
  searchShows(name: string): Observable<SearchResult[]> {
    return this.http.get<SearchResult[]>(
      `${this.apiUrl}/search/shows`,
      {
        params: { q: name }
      }
    );
  }

  // Get episodes
  getEpisodesByShowId(id: number): Observable<Episode[]> {
    return this.http.get<Episode[]>(
      `${this.apiUrl}/shows/${id}/episodes`
    );
  }
}
