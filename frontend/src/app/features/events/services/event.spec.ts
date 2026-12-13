import { TestBed } from '@angular/core/testing';

import {
  provideHttpClient
} from '@angular/common/http';

import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';

import { EventService } from './event';

import { EventResponse } from '../models/event-response';
import { PageResponse } from '../models/page-response';

describe('EventService', () => {

  let service: EventService;
  let httpMock: HttpTestingController;

  beforeEach(() => {

    TestBed.configureTestingModule({

      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]

    });

    service = TestBed.inject(EventService);

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {

    expect(service).toBeTruthy();

  });

  it('should retrieve paginated events', () => {

    const response: PageResponse<EventResponse> = {
      content: [],
      page: 0,
      size: 10,
      totalElements: 0,
      totalPages: 0,
      first: true,
      last: true
    };

    service.findAll(0, 10).subscribe(result => {

      expect(result).toEqual(response);

    });

    const request = httpMock.expectOne(
      '/api/events?page=0&size=10'
    );

    expect(request.request.method).toBe('GET');

    request.flush(response);

  });

  it('should delete an event by id', () => {

    service.delete(1).subscribe();

    const request = httpMock.expectOne('/api/events/1');

    expect(request.request.method).toBe('DELETE');

    request.flush(null, {
      status: 204,
      statusText: 'No Content'
    });

  });

});
