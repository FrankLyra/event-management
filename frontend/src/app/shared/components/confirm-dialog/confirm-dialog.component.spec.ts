import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef
} from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';

import {
  ConfirmDialogComponent
} from './confirm-dialog.component';

describe('ConfirmDialogComponent', () => {

  let component: ConfirmDialogComponent;

  let fixture: ComponentFixture<ConfirmDialogComponent>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      declarations: [
        ConfirmDialogComponent
      ],

      imports: [
        MatDialogModule,
        MatButtonModule
      ],

      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            title: 'Confirmar exclusão',
            message: 'Deseja excluir este evento?'
          }
        },
        {
          provide: MatDialogRef,
          useValue: {
            close: jasmine.createSpy('close')
          }
        }
      ]

    }).compileComponents();

    fixture = TestBed.createComponent(
      ConfirmDialogComponent
    );

    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  it('should create', () => {

    expect(component).toBeTruthy();

  });

});
