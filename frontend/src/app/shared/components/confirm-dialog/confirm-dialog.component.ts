import {
  ChangeDetectionStrategy,
  Component,
  inject
} from '@angular/core';

import {
  MAT_DIALOG_DATA
} from '@angular/material/dialog';

export interface ConfirmDialogData {
  title: string;
  message: string;
}

@Component({
  selector: 'app-confirm-dialog',
  standalone: false,
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConfirmDialogComponent {

  readonly data = inject<ConfirmDialogData>(MAT_DIALOG_DATA);

}
