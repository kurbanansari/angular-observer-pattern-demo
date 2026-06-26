import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { counterAnimation } from '../../../../shared/animations/notification.animations';

@Component({
  selector: 'app-statistics-card',
  templateUrl: './statistics-card.component.html',
  styleUrl: './statistics-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [counterAnimation],
})
export class StatisticsCardComponent {
  label = input.required<string>();
  value = input.required<number>();
  icon = input('📊');
  variant = input<'unread' | 'read' | 'total' | 'priority'>('total');
  trend = input('');
}
