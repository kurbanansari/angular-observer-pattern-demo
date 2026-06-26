import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { NotificationStore } from '../../services/notification-store.service';
import { NotificationDropdownComponent } from '../notification-dropdown/notification-dropdown.component';
import { ClickOutsideDirective } from '../../../../shared/directives/click-outside.directive';
import { bellShake, badgePulse } from '../../../../shared/animations/notification.animations';

@Component({
  selector: 'app-notification-bell',
  imports: [NotificationDropdownComponent, ClickOutsideDirective],
  templateUrl: './notification-bell.component.html',
  styleUrl: './notification-bell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [bellShake, badgePulse],
})
export class NotificationBellComponent {
  private readonly store = inject(NotificationStore);

  protected readonly unreadCount = this.store.unreadCount;
  protected readonly isOpen = signal(false);
  protected readonly bellState = signal<'idle' | 'shake'>('idle');
  protected readonly badgeState = signal<'idle' | 'pulse'>('idle');

  protected readonly badgeLabel = computed(() => {
    const count = this.unreadCount();
    if (count === 0) return '';
    return count > 99 ? '99+' : String(count);
  });

  constructor() {
    effect(() => {
      const latest = this.store.latestNotification();
      if (latest && !latest.read) {
        this.bellState.set('shake');
        this.badgeState.set('pulse');
        setTimeout(() => {
          this.bellState.set('idle');
          this.badgeState.set('idle');
        }, 600);
      }
    });
  }

  protected toggle(): void {
    this.isOpen.update((v) => !v);
  }

  protected close(): void {
    this.isOpen.set(false);
  }
}
