import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Notification } from '../../models/notification.model';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago.pipe';
import { cardSlide } from '../../../../shared/animations/notification.animations';

@Component({
  selector: 'app-notification-card',
  imports: [TimeAgoPipe],
  templateUrl: './notification-card.component.html',
  styleUrl: './notification-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [cardSlide],
  host: {
    role: 'listitem',
  },
})
export class NotificationCardComponent {
  notification = input.required<Notification>();
  compact = input(false);

  readonly cardClick = output<string>();

  protected iconFor(type: string): string {
    const icons: Record<string, string> = {
      success: '✓',
      info: 'ℹ',
      warning: '⚠',
      error: '✕',
    };
    return icons[type] ?? '•';
  }

  protected onClick(): void {
    this.cardClick.emit(this.notification().id);
  }
}
