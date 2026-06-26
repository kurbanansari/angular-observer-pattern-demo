import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DatePipe, KeyValuePipe } from '@angular/common';
import { NotificationStore } from '../../services/notification-store.service';
import { NotificationFeedService } from '../../services/notification-feed.service';
import { FakeWebSocketService } from '../../services/fake-websocket.service';
import { FakePollingService } from '../../services/fake-polling.service';
import { fadeIn } from '../../../../shared/animations/notification.animations';

@Component({
  selector: 'app-debug-panel',
  imports: [DatePipe, KeyValuePipe],
  templateUrl: './debug-panel.component.html',
  styleUrl: './debug-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [fadeIn],
})
export class DebugPanelComponent {
  private readonly store = inject(NotificationStore);
  private readonly feed = inject(NotificationFeedService);
  private readonly webSocket = inject(FakeWebSocketService);
  private readonly polling = inject(FakePollingService);

  protected readonly statistics = this.store.statistics;
  protected readonly lastUpdateAt = this.store.lastUpdateAt;
  protected readonly signalDeps = this.store.signalDependencies;
  protected readonly feedEvents = this.feed.eventLog;
  protected readonly feedActive = this.feed.isActive;
  protected readonly wsStatus = this.webSocket.connectionStatus;
  protected readonly pollStatus = this.polling.status;
  protected readonly wsEvents = this.webSocket.eventLog;
  protected readonly pollEvents = this.polling.eventLog;

  protected readonly activeFlowStep = signal(0);

  protected readonly flowSteps = [
    { label: 'Fake WebSocket', type: 'source' },
    { label: 'RxJS Observable', type: 'rxjs' },
    { label: 'NotificationFeedService', type: 'rxjs' },
    { label: 'NotificationStore', type: 'signal' },
    { label: 'Signals', type: 'signal' },
    { label: 'Computed Signals', type: 'signal' },
    { label: 'Angular Components', type: 'component' },
    { label: 'DOM', type: 'component' },
  ];

  protected readonly latestFeedEvent = computed(() => {
    const events = this.feedEvents();
    return events[0] ?? null;
  });

  constructor() {
    setInterval(() => {
      this.activeFlowStep.update((s) => (s + 1) % this.flowSteps.length);
    }, 1200);
  }
}
