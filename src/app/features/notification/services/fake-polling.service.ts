import { Injectable, signal } from '@angular/core';
import {
  Observable,
  Subject,
  catchError,
  delay,
  of,
  retry,
  switchMap,
  takeUntil,
  timer,
} from 'rxjs';
import { Notification, createNotification } from '../models/notification.model';

export type PollingStatus = 'idle' | 'polling' | 'success' | 'error' | 'paused';

export interface PollingEvent {
  type: 'poll_start' | 'poll_success' | 'poll_error' | 'poll_retry';
  count?: number;
  error?: string;
  timestamp: Date;
}

/**
 * Simulates REST polling with random latency, failures, and retries.
 * Returns Observable<Notification[]> every 30 seconds.
 */
@Injectable({ providedIn: 'root' })
export class FakePollingService {
  private readonly destroy$ = new Subject<void>();
  private readonly pollTrigger$ = new Subject<void>();
  private readonly _status = signal<PollingStatus>('idle');
  private readonly _paused = signal(false);

  readonly status = this._status.asReadonly();
  readonly paused = this._paused.asReadonly();
  readonly eventLog = signal<PollingEvent[]>([]);

  private readonly POLL_INTERVAL_MS = 30_000;
  private readonly FAILURE_RATE = 0.25;

  stream(): Observable<Notification[]> {
    return this.pollTrigger$.pipe(
      switchMap(() => this._simulateRequest()),
    );
  }

  start(): void {
    this._paused.set(false);
    this._status.set('polling');
    this._emit({ type: 'poll_start', timestamp: new Date() });

    timer(0, this.POLL_INTERVAL_MS)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        if (!this._paused()) {
          this.pollTrigger$.next();
        }
      });
  }

  stop(): void {
    this._paused.set(true);
    this._status.set('paused');
  }

  resume(): void {
    this._paused.set(false);
    this._status.set('polling');
    this.pollTrigger$.next();
  }

  triggerNow(): void {
    if (!this._paused()) {
      this.pollTrigger$.next();
    }
  }

  private _simulateRequest(): Observable<Notification[]> {
    this._status.set('polling');
    this._emit({ type: 'poll_start', timestamp: new Date() });

    const latency = 200 + Math.random() * 1800;
    const shouldFail = Math.random() < this.FAILURE_RATE;

    return of(null).pipe(
      delay(latency),
      switchMap(() => {
        if (shouldFail) {
          throw new Error('Network timeout — simulated 503');
        }
        const count = 1 + Math.floor(Math.random() * 3);
        const notifications = Array.from({ length: count }, () =>
          createNotification(),
        );
        this._status.set('success');
        this._emit({
          type: 'poll_success',
          count,
          timestamp: new Date(),
        });
        return of(notifications);
      }),
      retry({ count: 2, delay: 1500 }),
      catchError((err: Error) => {
        this._status.set('error');
        this._emit({
          type: 'poll_error',
          error: err.message,
          timestamp: new Date(),
        });
        return of([]);
      }),
    );
  }

  private _emit(event: PollingEvent): void {
    this.eventLog.update((log) => [event, ...log].slice(0, 50));
  }
}
