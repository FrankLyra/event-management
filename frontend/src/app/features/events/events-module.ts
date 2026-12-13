import { NgModule } from '@angular/core';

import { EventsRoutingModule } from './events-routing-module';
import { SharedModule } from '../../shared/shared-module';
import { EventListComponent } from './pages/event-list/event-list.component';
import { EventFormComponent } from './pages/event-form/event-form.component';
import { EventDetailComponent } from './pages/event-detail/event-detail.component';

import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatPaginatorIntl } from '@angular/material/paginator';

export function createPaginatorIntl(): MatPaginatorIntl {

  const paginator = new MatPaginatorIntl();

  paginator.itemsPerPageLabel = 'Itens por página:';
  paginator.nextPageLabel = 'Próxima página';
  paginator.previousPageLabel = 'Página anterior';
  paginator.firstPageLabel = 'Primeira página';
  paginator.lastPageLabel = 'Última página';

  paginator.getRangeLabel = (
    page: number,
    pageSize: number,
    length: number
  ): string => {

    if (length === 0 || pageSize === 0) {
      return `0 de ${length}`;
    }

    const startIndex = page * pageSize;
    const endIndex = Math.min(startIndex + pageSize, length);

    return `${startIndex + 1} – ${endIndex} de ${length}`;
  };

  return paginator;
}

@NgModule({
  declarations: [
    EventListComponent,
    EventFormComponent,
    EventDetailComponent,

  ],
  imports: [
    SharedModule,
    EventsRoutingModule,
    SharedModule,
    EventsRoutingModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatTooltipModule
  ],
  providers: [
    {
      provide: MatPaginatorIntl,
      useFactory: createPaginatorIntl
    }
  ]
})
export class EventsModule {}
