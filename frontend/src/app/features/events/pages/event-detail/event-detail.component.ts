import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  signal
} from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter, finalize, switchMap } from 'rxjs';

import { EventService } from '../../services/event';
import { EventResponse } from '../../models/event-response';

import {
  ConfirmDialogComponent,
  ConfirmDialogData
} from '../../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-event-detail',
  standalone: false,
  templateUrl: './event-detail.component.html',
  styleUrl: './event-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EventDetailComponent implements OnInit {

  private readonly eventService = inject(EventService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);

  readonly event = signal<EventResponse | null>(null);

  readonly loading = signal(false);
  readonly deleting = signal(false);

  readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    if (!Number.isSafeInteger(id) || id <= 0) {

      this.errorMessage.set(
        'Identificador de evento inválido.'
      );

      return;
    }

    this.loadEvent(id);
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
          this.event.set(event);
        },

        error: (error: HttpErrorResponse) => {

          this.errorMessage.set(
            error.status === 404
              ? 'Evento não encontrado.'
              : 'Não foi possível carregar o evento.'
          );
        }
      });
  }

  confirmDelete(event: EventResponse): void {

    if (this.deleting()) {
      return;
    }

    const dialogRef = this.dialog.open<
      ConfirmDialogComponent,
      ConfirmDialogData,
      boolean
    >(ConfirmDialogComponent, {

      width: '420px',

      data: {
        title: 'Confirmar exclusão',
        message: `Deseja excluir o evento "${event.titulo}"?`
      }
    });

    dialogRef.afterClosed()
      .pipe(

        filter(confirmed => confirmed === true),

        switchMap(() => {

          this.deleting.set(true);

          return this.eventService.delete(event.id)
            .pipe(
              finalize(() => this.deleting.set(false))
            );
        }),

        takeUntilDestroyed(this.destroyRef)

      )
      .subscribe({

        next: () => {

          this.snackBar.open(
            'Evento excluído com sucesso.',
            'Fechar',
            { duration: 4000 }
          );

          void this.router.navigate(['/events']);
        },

        error: (error: HttpErrorResponse) => {

          this.snackBar.open(
            error.status === 404
              ? 'Evento não encontrado.'
              : 'Não foi possível excluir o evento.',
            'Fechar',
            { duration: 5000 }
          );
        }
      });
  }
}
