import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter
} from '@angular/router';

import { of } from 'rxjs';

import { EventsModule } from '../../events-module';

import { EventService } from '../../services/event';

import { EventResponse } from '../../models/event-response';

import { EventDetailComponent } from './event-detail.component';

describe('EventDetailComponent', () => {

  let component: EventDetailComponent;

  let fixture: ComponentFixture<EventDetailComponent>;

  beforeEach(async () => {

    const event: EventResponse = {

      id: 1,
      titulo: 'Conferência Java',
      descricao: 'Evento sobre arquitetura de software',
      dataHora: '2027-05-20T17:00:00Z',
      local: 'Rio de Janeiro',
      createdAt: '2026-12-12T14:00:00Z',
      updatedAt: '2026-12-12T14:00:00Z'

    };

    const eventServiceMock = {

      findById: jasmine.createSpy('findById')
        .and.returnValue(of(event)),

      delete: jasmine.createSpy('delete')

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
        },

        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({
                id: '1'
              })
            }
          }
        }

      ]

    }).compileComponents();

    fixture = TestBed.createComponent(
      EventDetailComponent
    );

    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  it('should create', () => {

    expect(component).toBeTruthy();

  });

});
