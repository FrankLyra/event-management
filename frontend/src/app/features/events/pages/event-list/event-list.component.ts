

import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  signal
} from '@angular/core';

import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';

import { filter, finalize, switchMap } from 'rxjs';

import {
  ConfirmDialogComponent,
  ConfirmDialogData
} from '../../../../shared/components/confirm-dialog/confirm-dialog.component';

import { PageEvent } from '@angular/material/paginator';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { EventService } from '../../services/event';
import { EventResponse } from '../../models/event-response';

@Component({
  selector: 'app-event-list',
  standalone: false,
  templateUrl: './event-list.component.html',
  styleUrl: './event-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EventListComponent implements OnInit {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly deleting = signal(false);
  private readonly eventService = inject(EventService);
  private readonly destroyRef = inject(DestroyRef);

  readonly displayedColumns: string[] = [
    'titulo',
    'dataHora',
    'local',
    'actions'
  ];

  readonly events = signal<EventResponse[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly page = signal(0);
  readonly size = signal(10);
  readonly totalElements = signal(0);


  confirmDelete(event: EventResponse): void {

    if (this.deleting() || this.loading()) {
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

          if (
            this.events().length === 1 &&
            this.page() > 0
          ) {

            this.page.update(page => page - 1);
          }

          this.loadEvents();
        },

        error: (error: HttpErrorResponse) => {

          this.snackBar.open(
            error.status === 404
              ? 'Evento não encontrado.'
              : 'Não foi possível excluir o evento.',
            'Fechar',
            { duration: 5000 }
          );

          if (error.status === 404) {
            this.loadEvents();
          }
        }
      });
  }

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {

    if (this.loading()) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    this.eventService.findAll(
      this.page(),
      this.size()
    )
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: response => {
          this.events.set(response.content);
          this.totalElements.set(response.totalElements);
          this.page.set(response.page);
          this.size.set(response.size);
        },
        error: () => {
          this.errorMessage.set(
            'Não foi possível carregar os eventos. Tente novamente.'
          );
        }
      });
  }

  onPageChange(event: PageEvent): void {
    this.page.set(event.pageIndex);
    this.size.set(event.pageSize);

    this.loadEvents();
  }
}
