import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { EventRequest } from '../models/event-request';
import { EventResponse } from '../models/event-response';
import { PageResponse } from '../models/page-response';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = '/api/events';

  findAll(
    page: number = 0,
    size: number = 10
  ): Observable<PageResponse<EventResponse>> {

    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<EventResponse>>(
      this.apiUrl,
      { params }
    );
  }

  findById(id: number): Observable<EventResponse> {

    return this.http.get<EventResponse>(
      `${this.apiUrl}/${id}`
    );
  }

  create(request: EventRequest): Observable<EventResponse> {

    return this.http.post<EventResponse>(
      this.apiUrl,
      request
    );
  }

  update(
    id: number,
    request: EventRequest
  ): Observable<EventResponse> {

    return this.http.put<EventResponse>(
      `${this.apiUrl}/${id}`,
      request
    );
  }

  delete(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}
