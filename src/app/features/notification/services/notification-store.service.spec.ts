import { TestBed } from '@angular/core/testing';
import { NotificationStore } from './notification-store.service';
import { createNotification } from '../models/notification.model';

describe('NotificationStore', () => {
  let store: NotificationStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    store = TestBed.inject(NotificationStore);
    store.clear();
  });

  it('should start with empty state', () => {
    expect(store.totalCount()).toBe(0);
    expect(store.unreadCount()).toBe(0);
    expect(store.latestNotification()).toBeNull();
  });

  it('should add a notification', () => {
    const n = createNotification({ title: 'Test', message: 'Hello' });
    store.addOne(n);
    expect(store.totalCount()).toBe(1);
    expect(store.unreadCount()).toBe(1);
    expect(store.latestNotification()?.id).toBe(n.id);
  });

  it('should mark notification as read immutably', () => {
    const n = createNotification({ title: 'Test', message: 'Hello' });
    store.addOne(n);
    store.markRead(n.id);
    expect(store.unreadCount()).toBe(0);
    expect(store.readCount()).toBe(1);
  });

  it('should mark all as read', () => {
    store.addOne(createNotification());
    store.addOne(createNotification());
    store.markAllRead();
    expect(store.unreadCount()).toBe(0);
    expect(store.readCount()).toBe(2);
  });

  it('should remove a notification', () => {
    const n = createNotification();
    store.addOne(n);
    store.remove(n.id);
    expect(store.totalCount()).toBe(0);
  });

  it('should replace all notifications', () => {
    store.addOne(createNotification());
    const replacements = [createNotification(), createNotification()];
    store.replaceAll(replacements);
    expect(store.totalCount()).toBe(2);
  });

  it('should compute statistics', () => {
    const high = createNotification({ priority: 'high' });
    const low = createNotification({ priority: 'low' });
    store.addOne(high);
    store.addOne(low);
    store.markRead(low.id);
    const stats = store.statistics();
    expect(stats.unread).toBe(1);
    expect(stats.read).toBe(1);
    expect(stats.highPriority).toBe(1);
  });

  it('should return recent notifications sorted by date', () => {
    const older = createNotification({ createdAt: new Date('2026-01-01') });
    const newer = createNotification({ createdAt: new Date('2026-06-01') });
    store.addOne(older);
    store.addOne(newer);
    expect(store.recentNotifications()[0].id).toBe(newer.id);
  });
});
