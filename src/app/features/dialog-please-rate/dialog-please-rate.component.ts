import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { T } from '../../t.const';
import { IS_DONATION_UI_RESTRICTED } from '../../app.constants';
import { MatButton } from '@angular/material/button';
import { TranslatePipe } from '@ngx-translate/core';
import { MatIcon } from '@angular/material/icon';
import {
  CONTRIBUTING_URL,
  FEEDBACK_URL,
  RateDialogResult,
  getPrimaryCta,
} from './rate-dialog-state';

@Component({
  selector: 'dialog-please-rate',
  standalone: true,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatButton,
    MatIcon,
    TranslatePipe,
  ],
  templateUrl: './dialog-please-rate.component.html',
  styleUrl: './dialog-please-rate.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogPleaseRateComponent {
  private readonly _dialogRef =
    inject<MatDialogRef<DialogPleaseRateComponent, RateDialogResult>>(MatDialogRef);

  protected readonly T = T;
  // No sentiment gate: the GitHub-star button is shown to everyone, with a
  // separate, decoupled path to feedback.
  protected readonly view = signal<'main' | 'feedback'>('main');
  protected readonly cta = getPrimaryCta();
  protected readonly feedbackUrl = FEEDBACK_URL;
  protected readonly contributingUrl = CONTRIBUTING_URL;
  // The contribute link is hidden wherever the identical Help-menu link is hidden.
  protected readonly IS_DONATION_UI_RESTRICTED = IS_DONATION_UI_RESTRICTED;

  protected showFeedback(): void {
    this.view.set('feedback');
  }

  protected showMain(): void {
    this.view.set('main');
  }

  protected close(result: RateDialogResult): void {
    this._dialogRef.close(result);
  }
}
