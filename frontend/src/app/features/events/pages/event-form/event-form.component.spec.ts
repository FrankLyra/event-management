import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter
} from '@angular/router';

import { EventsModule } from '../../events-module';

import { EventService } from '../../services/event';

import { EventFormComponent } from './event-form.component';

describe('EventFormComponent', () => {

  let component: EventFormComponent;

  let fixture: ComponentFixture<EventFormComponent>;

  beforeEach(async () => {

    const eventServiceMock = {
      findById: jasmine.createSpy('findById'),
      create: jasmine.createSpy('create'),
      update: jasmine.createSpy('update')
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
              paramMap: convertToParamMap({})
            }
          }
        }

      ]

    }).compileComponents();

    fixture = TestBed.createComponent(
      EventFormComponent
    );

    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  it('should create', () => {

    expect(component).toBeTruthy();

  });

});
