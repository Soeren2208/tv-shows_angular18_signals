import {Injectable, ResourceLoaderParams} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {catchError, map, Observable, throwError} from 'rxjs';
import {Show} from '../model/show';
import {ShowDTO} from '../model/show-dto';

@Injectable({
  providedIn: 'root',
})
export class APIService {
  private baseUrl: string = "https://api.tvmaze.com";

  constructor(private httpClient: HttpClient) { }

  getShowDetails(title: string): Observable<Show> {
    const url = `${this.baseUrl}/singlesearch/shows?q=${encodeURIComponent(title)}`;
    return this.httpClient.get<ShowDTO>(url).pipe(
      map(dto => ({
        id: dto.id,
        title: dto.name,
        image: dto.image?.medium,
        summary: dto.summary
      })),
      catchError((err: HttpErrorResponse) => throwError(() => err))
    );
  }

}
