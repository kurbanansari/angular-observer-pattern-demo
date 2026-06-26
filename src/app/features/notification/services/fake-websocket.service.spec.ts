import { TestBed } from '@angular/core/testing';
import { FakeWebSocketService } from './fake-websocket.service';

describe('FakeWebSocketService', () => {
  let service: FakeWebSocketService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FakeWebSocketService);
    service.disconnect();
  });

  it('should start disconnected', () => {
    expect(service.connectionStatus()).toBe('disconnected');
  });

  it('should connect and update status', async () => {
    service.connect();
    expect(service.connectionStatus()).toBe('connecting');
    await new Promise((r) => setTimeout(r, 900));
    expect(service.connectionStatus()).toBe('connected');
  });

  it('should emit notifications when connected', async () => {
    const notifications: unknown[] = [];
    service.stream().subscribe((n) => notifications.push(n));
    service.connect();
    await new Promise((r) => setTimeout(r, 8000));
    expect(notifications.length).toBeGreaterThan(0);
  }, 10000);

  it('should disconnect', async () => {
    service.connect();
    await new Promise((r) => setTimeout(r, 900));
    service.disconnect();
    expect(service.connectionStatus()).toBe('disconnected');
  });

  it('should pause and resume', async () => {
    service.connect();
    await new Promise((r) => setTimeout(r, 900));
    service.pause();
    expect(service.paused()).toBe(true);
    service.resume();
    expect(service.paused()).toBe(false);
  });
});
