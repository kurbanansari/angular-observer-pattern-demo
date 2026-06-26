import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { DashboardComponent } from './dashboard.component';
import { NotificationStore } from '../../services/notification-store.service';
import { createNotification } from '../../models/notification.model';

describe('DashboardComponent', () => {
  let fixture: ComponentFixture<DashboardComponent>;
  let store: NotificationStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [provideRouter([]), provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    store = TestBed.inject(NotificationStore);
    store.clear();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display statistics from store', () => {
    store.addOne(createNotification());
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Unread');
  });

  it('should clear notifications', () => {
    store.addOne(createNotification());
    fixture.componentInstance['clear']();
    expect(store.totalCount()).toBe(0);
  });
});
