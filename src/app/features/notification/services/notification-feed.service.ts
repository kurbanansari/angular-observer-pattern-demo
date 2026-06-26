import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { merge, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Notification, createNotification } from '../models/notification.model';
import { FakePollingService } from './fake-polling.service';
import { FakeWebSocketService } from './fake-websocket.service';
import { NotificationStore } from './notification-store.service';

export interface FeedEvent {
  source: 'websocket' | 'polling' | 'manual';
  action: 'add' | 'replace' | 'error';
  count: number;
  timestamp: Date;
  detail?: string;
}

/**
 * Bridges async RxJS streams into the Signal-based store.
 * The store never knows where data originates — clean separation of concerns.
 */
@Injectable({ providedIn: 'root' })
export class NotificationFeedService {
  private readonly store = inject(NotificationStore);
  private readonly webSocket = inject(FakeWebSocketService);
  private readonly polling = inject(FakePollingService);
  private readonly destroyRef = inject(DestroyRef);

  private readonly _isActive = signal(false);

  readonly eventLog = signal<FeedEvent[]>([]);
  readonly isActive = this._isActive.asReadonly();

  start(): void {
    if (this._isActive()) return;
    this._isActive.set(true);

    this.webSocket.connect();
    this.polling.start();

    const ws$ = this.webSocket.stream().pipe(
      tap((notification) => {
        this.store.addOne(notification);
        this._log({
          source: 'websocket',
          action: 'add',
          count: 1,
          timestamp: new Date(),
        });
      }),
      catchError((err: Error) => {
        this._log({
          source: 'websocket',
          action: 'error',
          count: 0,
          timestamp: new Date(),
          detail: err.message,
        });
        return of(null);
      }),
    );

    const poll$ = this.polling.stream().pipe(
      tap((notifications: Notification[]) => {
        if (notifications.length === 0) return;
        const existing = this.store.notifications();
        const merged = this._mergeUnique(existing, notifications);
        this.store.replaceAll(merged);
        this._log({
          source: 'polling',
          action: 'replace',
          count: notifications.length,
          timestamp: new Date(),
        });
      }),
      catchError((err: Error) => {
        this._log({
          source: 'polling',
          action: 'error',
          count: 0,
          timestamp: new Date(),
          detail: err.message,
        });
        return of([]);
      }),
    );

    merge(ws$, poll$)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  stop(): void {
    this.webSocket.disconnect();
    this.polling.stop();
    this._isActive.set(false);
  }

  generateManual(): void {
    const notification = createNotification({
      title: 'Manual notification',
      message: 'Generated from the dashboard toolbar',
    });
    this.store.addOne(notification);
    this._log({
      source: 'manual',
      action: 'add',
      count: 1,
      timestamp: new Date(),
    });
  }

  pauseWebSocket(): void {
    this.webSocket.pause();
  }

  resumeWebSocket(): void {
    this.webSocket.resume();
  }

  pausePolling(): void {
    this.polling.stop();
  }

  resumePolling(): void {
    this.polling.resume();
  }

  private _mergeUnique(
    existing: Notification[],
    incoming: Notification[],
  ): Notification[] {
    const map = new Map<string, Notification>();
    for (const n of existing) map.set(n.id, n);
    for (const n of incoming) map.set(n.id, n);
    return [...map.values()].sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
  }

  private _log(event: FeedEvent): void {
    this.eventLog.update((log) => [event, ...log].slice(0, 100));
  }
}
