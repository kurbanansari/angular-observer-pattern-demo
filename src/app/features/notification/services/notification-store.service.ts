import { Injectable, computed, signal } from '@angular/core';
import {
  Notification,
  NotificationStatistics,
} from '../models/notification.model';

/**
 * Single Source of Truth for notification state.
 * Pure Signals — no RxJS. Components read computed values; feed services write via methods.
 */
@Injectable({ providedIn: 'root' })
export class NotificationStore {
  private readonly _notifications = signal<Notification[]>([]);
  private readonly _lastUpdateAt = signal<Date | null>(null);

  readonly notifications = this._notifications.asReadonly();
  readonly lastUpdateAt = this._lastUpdateAt.asReadonly();

  readonly unreadCount = computed(() =>
    this._notifications().filter((n) => !n.read).length,
  );

  readonly readCount = computed(() =>
    this._notifications().filter((n) => n.read).length,
  );

  readonly totalCount = computed(() => this._notifications().length);

  readonly latestNotification = computed(() => {
    const items = this._notifications();
    if (items.length === 0) return null;
    return [...items].sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    )[0];
  });

  readonly statistics = computed<NotificationStatistics>(() => ({
    unread: this.unreadCount(),
    read: this.readCount(),
    total: this.totalCount(),
    highPriority: this._notifications().filter((n) => n.priority === 'high').length,
  }));

  readonly recentNotifications = computed(() =>
    [...this._notifications()]
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 10),
  );

  /** Computed dependency map for the debug panel */
  readonly signalDependencies = computed(() => ({
    notifications: this._notifications().length,
    unreadCount: ['notifications'],
    readCount: ['notifications'],
    totalCount: ['notifications'],
    latestNotification: ['notifications'],
    statistics: ['unreadCount', 'readCount', 'totalCount', 'notifications'],
    recentNotifications: ['notifications'],
  }));

  addOne(notification: Notification): void {
    this._notifications.update((current) => [notification, ...current]);
    this._touch();
  }

  replaceAll(notifications: Notification[]): void {
    this._notifications.set([...notifications]);
    this._touch();
  }

  markRead(id: string): void {
    this._notifications.update((current) =>
      current.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
    this._touch();
  }

  markAllRead(): void {
    this._notifications.update((current) =>
      current.map((n) => ({ ...n, read: true })),
    );
    this._touch();
  }

  remove(id: string): void {
    this._notifications.update((current) => current.filter((n) => n.id !== id));
    this._touch();
  }

  clear(): void {
    this._notifications.set([]);
    this._touch();
  }

  private _touch(): void {
    this._lastUpdateAt.set(new Date());
  }
}
