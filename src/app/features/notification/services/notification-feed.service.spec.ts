import { TestBed } from '@angular/core/testing';
import { NotificationFeedService } from './notification-feed.service';
import { NotificationStore } from './notification-store.service';

describe('NotificationFeedService', () => {
  let feed: NotificationFeedService;
  let store: NotificationStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    feed = TestBed.inject(NotificationFeedService);
    store = TestBed.inject(NotificationStore);
    store.clear();
  });

  it('should be created', () => {
    expect(feed).toBeTruthy();
  });

  it('should start and set active', () => {
    feed.start();
    expect(feed.isActive()).toBe(true);
  });

  it('should not start twice', () => {
    feed.start();
    feed.start();
    expect(feed.isActive()).toBe(true);
  });

  it('should generate manual notification', () => {
    feed.generateManual();
    expect(store.totalCount()).toBe(1);
    expect(feed.eventLog().length).toBe(1);
    expect(feed.eventLog()[0].source).toBe('manual');
  });

  it('should stop feed', () => {
    feed.start();
    feed.stop();
    expect(feed.isActive()).toBe(false);
  });

  it('should receive websocket notifications', async () => {
    feed.start();
    await new Promise((r) => setTimeout(r, 8000));
    expect(store.totalCount()).toBeGreaterThan(0);
    expect(feed.eventLog().some((e) => e.source === 'websocket')).toBe(true);
  }, 10000);
});
