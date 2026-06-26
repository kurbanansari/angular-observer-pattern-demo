import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NotificationStore } from '../../services/notification-store.service';
import { NotificationCardComponent } from '../notification-card/notification-card.component';
import { dropdownAnimation, listAnimation } from '../../../../shared/animations/notification.animations';

@Component({
  selector: 'app-notification-dropdown',
  imports: [NotificationCardComponent, RouterLink],
  templateUrl: './notification-dropdown.component.html',
  styleUrl: './notification-dropdown.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [dropdownAnimation, listAnimation],
  host: {
    role: 'dialog',
    'aria-label': 'Notifications panel',
  },
})
export class NotificationDropdownComponent {
  private readonly store = inject(NotificationStore);

  readonly closed = output<void>();

  protected readonly recentNotifications = this.store.recentNotifications;
  protected readonly unreadCount = this.store.unreadCount;

  protected markAllRead(): void {
    this.store.markAllRead();
  }

  protected onCardClick(id: string): void {
    this.store.markRead(id);
  }

  protected close(): void {
    this.closed.emit();
  }
}
