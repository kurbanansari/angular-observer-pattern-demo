import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { NotificationBellComponent } from './notification-bell.component';
import { NotificationStore } from '../../services/notification-store.service';
import { createNotification } from '../../models/notification.model';

describe('NotificationBellComponent', () => {
  let fixture: ComponentFixture<NotificationBellComponent>;
  let store: NotificationStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotificationBellComponent],
      providers: [provideRouter([]), provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(NotificationBellComponent);
    store = TestBed.inject(NotificationStore);
    store.clear();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show badge when unread notifications exist', () => {
    store.addOne(createNotification());
    fixture.detectChanges();
    const badge = fixture.nativeElement.querySelector('.bell__badge');
    expect(badge).toBeTruthy();
    expect(badge.textContent.trim()).toBe('1');
  });

  it('should toggle dropdown', () => {
    const button = fixture.nativeElement.querySelector('.bell__button');
    button.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.dropdown')).toBeTruthy();
  });

  it('should not show badge when no unread', () => {
    const n = createNotification();
    store.addOne(n);
    store.markRead(n.id);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.bell__badge')).toBeFalsy();
  });
});
