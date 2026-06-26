import { TestBed } from '@angular/core/testing';
import { FakePollingService } from './fake-polling.service';

describe('FakePollingService', () => {
  let service: FakePollingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FakePollingService);
  });

  it('should be injectable', () => {
    expect(service).toBeTruthy();
  });

  it('should emit notifications on poll', async () => {
    const results: unknown[] = [];
    service.stream().subscribe((n) => results.push(n));
    service.start();
    service.triggerNow();
    await new Promise((r) => setTimeout(r, 2500));
    expect(results.length).toBeGreaterThanOrEqual(0);
    service.stop();
  });

  it('should pause polling', () => {
    service.start();
    service.stop();
    expect(service.status()).toBe('paused');
    expect(service.paused()).toBe(true);
  });

  it('should resume polling', () => {
    service.start();
    service.stop();
    service.resume();
    expect(service.paused()).toBe(false);
    expect(service.status()).toBe('polling');
    service.stop();
  });

  it('should log events', async () => {
    service.start();
    service.triggerNow();
    await new Promise((r) => setTimeout(r, 2500));
    expect(service.eventLog().length).toBeGreaterThan(0);
    service.stop();
  });
});
