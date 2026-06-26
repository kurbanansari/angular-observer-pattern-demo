import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme.service';
import { NotificationBellComponent } from '../../../features/notification/components/notification-bell/notification-bell.component';

@Component({
  selector: 'app-top-nav',
  imports: [RouterLink, RouterLinkActive, NotificationBellComponent],
  templateUrl: './top-nav.component.html',
  styleUrl: './top-nav.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopNavComponent {
  private readonly theme = inject(ThemeService);

  protected readonly currentTheme = this.theme.theme;

  protected toggleTheme(): void {
    this.theme.toggle();
  }
}
