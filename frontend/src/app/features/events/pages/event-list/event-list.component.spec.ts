import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { EventsModule } from '../../events-module';

import { EventService } from '../../services/event';

import { EventListComponent } from './event-list.component';

describe('EventListComponent', () => {

  let component: EventListComponent;

  let fixture: ComponentFixture<EventListComponent>;

  beforeEach(async () => {

    const eventServiceMock = {

      findAll: jasmine.createSpy('findAll')
        .and.returnValue(of({

          content: [],
          page: 0,
          size: 10,
          totalElements: 0,
          totalPages: 0,
          first: true,
          last: true

        }))

    };

    await TestBed.configureTestingModule({

      imports: [
        EventsModule
      ],

      providers: [

        provideRouter([]),

        {
          provide: EventService,
          useValue: eventServiceMock
        }

      ]

    }).compileComponents();

    fixture = TestBed.createComponent(
      EventListComponent
    );

    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  it('should create', () => {

    expect(component).toBeTruthy();

  });

});
