import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { NotificationStore } from '../../services/notification-store.service';
import { NotificationFeedService } from '../../services/notification-feed.service';
import { FakeWebSocketService } from '../../services/fake-websocket.service';
import { FakePollingService } from '../../services/fake-polling.service';
import { StatisticsCardComponent } from '../../components/statistics-card/statistics-card.component';
import { NotificationCardComponent } from '../../components/notification-card/notification-card.component';
import { DebugPanelComponent } from '../../components/debug-panel/debug-panel.component';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago.pipe';
import { listAnimation } from '../../../../shared/animations/notification.animations';

@Component({
  selector: 'app-dashboard',
  imports: [
    StatisticsCardComponent,
    NotificationCardComponent,
    DebugPanelComponent,
    TimeAgoPipe,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [listAnimation],
})
export class DashboardComponent implements OnInit {
  private readonly store = inject(NotificationStore);
  private readonly feed = inject(NotificationFeedService);
  private readonly webSocket = inject(FakeWebSocketService);
  private readonly polling = inject(FakePollingService);

  protected readonly statistics = this.store.statistics;
  protected readonly recentNotifications = this.store.recentNotifications;
  protected readonly feedEvents = this.feed.eventLog;

  protected readonly wsPaused = this.webSocket.paused;
  protected readonly pollPaused = this.polling.paused;

  protected readonly selectedId = signal<string | null>(null);

  ngOnInit(): void {
    this.feed.start();
  }

  protected generate(): void {
    this.feed.generateManual();
  }

  protected markRead(): void {
    const id = this.selectedId() ?? this.store.latestNotification()?.id;
    if (id) this.store.markRead(id);
  }

  protected markAllRead(): void {
    this.store.markAllRead();
  }

  protected clear(): void {
    this.store.clear();
  }

  protected toggleWs(): void {
    if (this.wsPaused()) {
      this.feed.resumeWebSocket();
    } else {
      this.feed.pauseWebSocket();
    }
  }

  protected togglePolling(): void {
    if (this.pollPaused()) {
      this.feed.resumePolling();
    } else {
      this.feed.pausePolling();
    }
  }

  protected onCardClick(id: string): void {
    this.selectedId.set(id);
    this.store.markRead(id);
  }
}
