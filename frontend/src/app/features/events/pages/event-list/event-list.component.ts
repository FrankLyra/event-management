import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  signal
} from '@angular/core';

import { PageEvent } from '@angular/material/paginator';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';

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
