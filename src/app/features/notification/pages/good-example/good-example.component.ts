import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NotificationStore } from '../../services/notification-store.service';
import { NotificationFeedService } from '../../services/notification-feed.service';
import { StatisticsCardComponent } from '../../components/statistics-card/statistics-card.component';
import { NotificationCardComponent } from '../../components/notification-card/notification-card.component';

/**
 * Clean architecture reference — tiny component, signals from store, no subscriptions.
 */
@Component({
  selector: 'app-good-example',
  imports: [StatisticsCardComponent, NotificationCardComponent],
  templateUrl: './good-example.component.html',
  styleUrl: './good-example.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GoodExampleComponent {
  private readonly store = inject(NotificationStore);
  private readonly feed = inject(NotificationFeedService);

  protected readonly statistics = this.store.statistics;
  protected readonly recentNotifications = this.store.recentNotifications;

  protected generate(): void {
    this.feed.generateManual();
  }

  protected markAllRead(): void {
    this.store.markAllRead();
  }

  protected clear(): void {
    this.store.clear();
  }

  protected onCardClick(id: string): void {
    this.store.markRead(id);
  }
}
