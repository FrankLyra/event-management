import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  signal
} from '@angular/core';

import {
  AbstractControl,
  FormBuilder,
  ValidationErrors,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';

import { EventService } from '../../services/event';
import { EventRequest } from '../../models/event-request';

@Component({
  selector: 'app-event-form',
  standalone: false,
  templateUrl: './event-form.component.html',
  styleUrl: './event-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EventFormComponent implements OnInit {

  private readonly formBuilder = inject(FormBuilder);
  private readonly eventService = inject(EventService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);

  readonly eventId = signal<number | null>(null);

  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly loadFailed = signal(false);

  readonly errorMessage = signal<string | null>(null);

  readonly form = this.formBuilder.nonNullable.group({

    titulo: [
      '',
      [
        Validators.required,
        Validators.maxLength(100),
        this.notBlank
      ]
    ],

    descricao: [
      '',
      [
        Validators.required,
        Validators.maxLength(1000),
        this.notBlank
      ]
    ],

    data: ['', Validators.required],

    hora: ['', Validators.required],

    local: [
      '',
      [
        Validators.required,
        Validators.maxLength(200),
        this.notBlank
      ]
    ]

  }, {
    validators: this.futureDateValidator
  });

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id !== null) {

      const parsedId = Number(id);

      if (!Number.isSafeInteger(parsedId) || parsedId <= 0) {
        this.loadFailed.set(true);
        this.errorMessage.set('Identificador de evento inválido.');
        return;
      }

      this.eventId.set(parsedId);
      this.loadEvent(parsedId);
    }
  }

  private loadEvent(id: number): void {

    this.loading.set(true);
    this.errorMessage.set(null);

    this.eventService.findById(id)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false))
      )
      .subscribe({

        next: event => {

          const date = new Date(event.dataHora);

          this.form.patchValue({
            titulo: event.titulo,
            descricao: event.descricao,
            data: this.formatDate(date),
            hora: this.formatTime(date),
            local: event.local
          });
        },

        error: (error: HttpErrorResponse) => {

          this.loadFailed.set(true);

          this.errorMessage.set(
            error.status === 404
              ? 'Evento não encontrado.'
              : 'Não foi possível carregar o evento.'
          );
        }
      });
  }

  save(): void {

    if (this.saving() || this.loading() || this.loadFailed()) {
      return;
    }

    this.form.updateValueAndValidity();

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.errorMessage.set(null);

    const values = this.form.getRawValue();

    const request: EventRequest = {
      titulo: values.titulo.trim(),
      descricao: values.descricao.trim(),
      dataHora: new Date(
        `${values.data}T${values.hora}:00`
      ).toISOString(),
      local: values.local.trim()
    };

    const id = this.eventId();

    const operation$ = id === null
      ? this.eventService.create(request)
      : this.eventService.update(id, request);

    operation$
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.saving.set(false))
      )
      .subscribe({

        next: () => {

          const message = id === null
            ? 'Evento cadastrado com sucesso.'
            : 'Evento atualizado com sucesso.';

          this.snackBar.open(message, 'Fechar', {
            duration: 4000
          });

          void this.router.navigate(['/events']);
        },

        error: (error: HttpErrorResponse) => {
          this.handleSaveError(error);
        }
      });
  }

  private handleSaveError(error: HttpErrorResponse): void {

    if (error.status === 400 && error.error?.errors) {

      const errors = error.error.errors as Record<string, string>;

      this.errorMessage.set(
        Object.values(errors).join(' ')
      );

      return;
    }

    if (error.status === 404) {
      this.errorMessage.set('Evento não encontrado.');
      return;
    }

    this.errorMessage.set(
      'Não foi possível salvar o evento. Tente novamente.'
    );
  }

  private notBlank(
    control: AbstractControl
  ): ValidationErrors | null {

    const value = control.value;

    return typeof value === 'string' &&
    value.length > 0 &&
    value.trim().length === 0
      ? { blank: true }
      : null;
  }

  private futureDateValidator(
    control: AbstractControl
  ): ValidationErrors | null {

    const data = control.get('data')?.value;
    const hora = control.get('hora')?.value;

    if (!data || !hora) {
      return null;
    }

    const date = new Date(`${data}T${hora}:00`);

    if (Number.isNaN(date.getTime())) {
      return { invalidDate: true };
    }

    return date.getTime() < Date.now()
      ? { pastDate: true }
      : null;
  }

  private formatDate(date: Date): string {

    const year = date.getFullYear();

    const month = String(
      date.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
      date.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  private formatTime(date: Date): string {

    const hours = String(
      date.getHours()
    ).padStart(2, '0');

    const minutes = String(
      date.getMinutes()
    ).padStart(2, '0');

    return `${hours}:${minutes}`;
  }
}
