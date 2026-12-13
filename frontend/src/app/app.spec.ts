import { TestBed } from '@angular/core/testing';

import { provideRouter } from '@angular/router';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';

import {
  RouterLink,
  RouterOutlet
} from '@angular/router';

import { App } from './app';

describe('App', () => {

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      declarations: [
        App
      ],

      imports: [
        MatToolbarModule,
        MatIconModule,
        RouterLink,
        RouterOutlet
      ],

      providers: [
        provideRouter([])
      ]

    }).compileComponents();

  });

  it('should create the app', () => {

    const fixture = TestBed.createComponent(App);

    expect(fixture.componentInstance).toBeTruthy();

  });

  it('should render the application title', () => {

    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;

    expect(
      element.querySelector('.app-brand')?.textContent
    ).toContain('Gestão de Eventos');

  });

});
