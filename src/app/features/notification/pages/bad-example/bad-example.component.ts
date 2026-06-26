import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { BehaviorSubject, Subscription, interval } from 'rxjs';
import { Notification, createNotification } from '../../models/notification.model';

/**
 * INTENTIONALLY BAD — demonstrates anti-patterns for educational comparison.
 * Do NOT use this approach in production.
 */
@Component({
  selector: 'app-bad-example',
  templateUrl: './bad-example.component.html',
  styleUrl: './bad-example.component.scss',
  changeDetection: ChangeDetectionStrategy.Default,
})
export class BadExampleComponent implements OnInit, OnDestroy {
  // Anti-pattern: duplicated state across multiple sources
  notifications: Notification[] = [];
  unreadCount = 0;
  totalCount = 0;

  // Anti-pattern: BehaviorSubject used as component state
  private notifications$ = new BehaviorSubject<Notification[]>([]);
  private subscriptions: Subscription[] = [];

  // Anti-pattern: manual interval instead of proper stream management
  private intervalId?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    // Anti-pattern: nested subscriptions without proper cleanup tracking
    this.subscriptions.push(
      this.notifications$.subscribe((items) => {
        this.notifications = items;
        this.recalculateCounts();
      }),
    );

    // Anti-pattern: setInterval in component
    this.intervalId = setInterval(() => {
      const current = this.notifications$.value;
      // Anti-pattern: direct mutation
      current.push(createNotification());
      this.notifications$.next(current);
    }, 4000);

    // Anti-pattern: another subscription causing race conditions
    interval(6000).subscribe(() => {
      const items = this.notifications$.value;
      if (items.length > 0) {
        // Anti-pattern: mutating read state in place
        items[0].read = true;
        this.notifications$.next(items);
      }
    });
  }

  ngOnDestroy(): void {
    // Anti-pattern: incomplete cleanup — interval subscription never unsubscribed
    this.subscriptions.forEach((s) => s.unsubscribe());
    if (this.intervalId) clearInterval(this.intervalId);
  }

  addNotification(): void {
    const items = this.notifications$.value;
    items.unshift(createNotification());
    this.notifications$.next(items);
  }

  markAllRead(): void {
    // Anti-pattern: mutating objects in place
    this.notifications$.value.forEach((n) => (n.read = true));
    this.notifications$.next(this.notifications$.value);
  }

  clear(): void {
    this.notifications$.next([]);
  }

  private recalculateCounts(): void {
    this.unreadCount = this.notifications.filter((n) => !n.read).length;
    this.totalCount = this.notifications.length;
  }
}
