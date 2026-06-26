import { Injectable, signal } from '@angular/core';
import { Observable, Subject, timer } from 'rxjs';
import { filter, map, takeUntil } from 'rxjs/operators';
import {
  ConnectionStatus,
  Notification,
  createNotification,
} from '../models/notification.model';

export interface WebSocketEvent {
  type: 'notification' | 'heartbeat' | 'status';
  payload?: Notification;
  status?: ConnectionStatus;
  timestamp: Date;
}

/**
 * Simulates a production WebSocket connection using RxJS.
 * Emits random notifications every 3–7 seconds when connected.
 */
@Injectable({ providedIn: 'root' })
export class FakeWebSocketService {
  private readonly destroy$ = new Subject<void>();
  private readonly events$ = new Subject<WebSocketEvent>();
  private readonly _connectionStatus = signal<ConnectionStatus>('disconnected');
  private readonly _paused = signal(false);
  private reconnectAttempts = 0;

  readonly connectionStatus = this._connectionStatus.asReadonly();
  readonly paused = this._paused.asReadonly();
  readonly eventLog = signal<WebSocketEvent[]>([]);

  stream(): Observable<Notification> {
    return this.events$.pipe(
      filter((e) => e.type === 'notification' && !!e.payload),
      map((e) => e.payload!),
    );
  }

  connect(): void {
    if (this._connectionStatus() === 'connected') return;
    this._setStatus('connecting');
    this._paused.set(false);

    timer(800)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this._setStatus('connected');
        this.reconnectAttempts = 0;
        this._startNotificationLoop();
        this._emitHeartbeat();
      });
  }

  disconnect(): void {
    this._paused.set(true);
    this._setStatus('disconnected');
  }

  reconnect(): void {
    this.disconnect();
    this.reconnectAttempts++;
    this._setStatus('reconnecting');

    const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 8000);
    timer(delay)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.connect());
  }

  pause(): void {
    this._paused.set(true);
  }

  resume(): void {
    if (this._connectionStatus() !== 'connected') {
      this.connect();
      return;
    }
    this._paused.set(false);
  }

  private _startNotificationLoop(): void {
    const scheduleNext = () => {
      const delay = 3000 + Math.random() * 4000;
      timer(delay)
        .pipe(takeUntil(this.destroy$))
        .subscribe(() => {
          if (
            this._connectionStatus() === 'connected' &&
            !this._paused()
          ) {
            const notification = createNotification();
            this._pushEvent({
              type: 'notification',
              payload: notification,
              timestamp: new Date(),
            });
          }
          if (this._connectionStatus() === 'connected') {
            scheduleNext();
          }
        });
    };
    scheduleNext();
  }

  private _emitHeartbeat(): void {
    timer(0, 15000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        if (this._connectionStatus() === 'connected') {
          this._pushEvent({ type: 'heartbeat', timestamp: new Date() });
        }
      });
  }

  private _setStatus(status: ConnectionStatus): void {
    this._connectionStatus.set(status);
    this._pushEvent({ type: 'status', status, timestamp: new Date() });
  }

  private _pushEvent(event: WebSocketEvent): void {
    this.events$.next(event);
    this.eventLog.update((log) => [event, ...log].slice(0, 50));
  }
}
