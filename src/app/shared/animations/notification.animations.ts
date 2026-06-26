import {
  trigger,
  transition,
  style,
  animate,
  query,
  stagger,
  keyframes,
} from '@angular/animations';

export const bellShake = trigger('bellShake', [
  transition('* => shake', [
    animate(
      '600ms ease-in-out',
      keyframes([
        style({ transform: 'rotate(0deg)', offset: 0 }),
        style({ transform: 'rotate(14deg)', offset: 0.1 }),
        style({ transform: 'rotate(-12deg)', offset: 0.2 }),
        style({ transform: 'rotate(10deg)', offset: 0.3 }),
        style({ transform: 'rotate(-8deg)', offset: 0.4 }),
        style({ transform: 'rotate(6deg)', offset: 0.5 }),
        style({ transform: 'rotate(-4deg)', offset: 0.6 }),
        style({ transform: 'rotate(2deg)', offset: 0.7 }),
        style({ transform: 'rotate(0deg)', offset: 1 }),
      ]),
    ),
  ]),
]);

export const badgePulse = trigger('badgePulse', [
  transition('* => pulse', [
    animate(
      '400ms ease-out',
      keyframes([
        style({ transform: 'scale(1)', offset: 0 }),
        style({ transform: 'scale(1.35)', offset: 0.5 }),
        style({ transform: 'scale(1)', offset: 1 }),
      ]),
    ),
  ]),
]);

export const dropdownAnimation = trigger('dropdown', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(-8px) scale(0.96)' }),
    animate('200ms cubic-bezier(0.16, 1, 0.3, 1)', style({ opacity: 1, transform: 'translateY(0) scale(1)' })),
  ]),
  transition(':leave', [
    animate('150ms ease-in', style({ opacity: 0, transform: 'translateY(-4px) scale(0.98)' })),
  ]),
]);

export const cardSlide = trigger('cardSlide', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateX(-16px)' }),
    animate('300ms cubic-bezier(0.16, 1, 0.3, 1)', style({ opacity: 1, transform: 'translateX(0)' })),
  ]),
  transition(':leave', [
    animate('200ms ease-in', style({ opacity: 0, transform: 'translateX(16px)' })),
  ]),
]);

export const fadeIn = trigger('fadeIn', [
  transition(':enter', [
    style({ opacity: 0 }),
    animate('250ms ease-out', style({ opacity: 1 })),
  ]),
]);

export const listAnimation = trigger('listAnimation', [
  transition('* => *', [
    query(
      ':enter',
      [
        style({ opacity: 0, transform: 'translateY(12px)' }),
        stagger(50, [
          animate('300ms cubic-bezier(0.16, 1, 0.3, 1)', style({ opacity: 1, transform: 'translateY(0)' })),
        ]),
      ],
      { optional: true },
    ),
  ]),
]);

export const counterAnimation = trigger('counterAnimation', [
  transition('* => *', [
    animate('300ms ease-out'),
  ]),
]);
