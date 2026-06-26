export type NotificationType = 'success' | 'info' | 'warning' | 'error';
export type NotificationPriority = 'low' | 'medium' | 'high';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  priority: NotificationPriority;
  read: boolean;
  createdAt: Date;
}

export interface NotificationStatistics {
  unread: number;
  read: number;
  total: number;
  highPriority: number;
}

export type ConnectionStatus = 'connected' | 'connecting' | 'disconnected' | 'reconnecting';

export const NOTIFICATION_TEMPLATES: readonly {
  title: string;
  message: string;
  type: NotificationType;
  priority: NotificationPriority;
}[] = [
  { title: 'Payment received', message: 'Invoice #4821 paid — $2,450.00', type: 'success', priority: 'medium' },
  { title: 'Deployment completed', message: 'Production deploy v2.14.0 succeeded', type: 'success', priority: 'low' },
  { title: 'Build failed', message: 'CI pipeline failed on branch feature/auth', type: 'error', priority: 'high' },
  { title: 'Server restarted', message: 'api-prod-03 restarted after health check', type: 'info', priority: 'medium' },
  { title: 'Invoice generated', message: 'Monthly invoice #INV-2026-061 ready', type: 'info', priority: 'low' },
  { title: 'New user registered', message: 'sarah.chen@acme.io joined workspace', type: 'info', priority: 'low' },
  { title: 'Backup completed', message: 'Nightly database backup finished', type: 'success', priority: 'low' },
  { title: 'Security warning', message: 'Unusual login attempt from new location', type: 'warning', priority: 'high' },
  { title: 'Profile updated', message: 'Account settings changed successfully', type: 'info', priority: 'low' },
  { title: 'Rate limit exceeded', message: 'API key prod-key-7 hit 90% quota', type: 'warning', priority: 'high' },
  { title: 'SSL certificate expiring', message: 'Certificate for api.acme.io expires in 7 days', type: 'warning', priority: 'medium' },
  { title: 'Webhook delivered', message: 'Event order.created sent to partner endpoint', type: 'success', priority: 'low' },
];

export function createNotification(partial?: Partial<Notification>): Notification {
  const template = NOTIFICATION_TEMPLATES[Math.floor(Math.random() * NOTIFICATION_TEMPLATES.length)];
  return {
    id: crypto.randomUUID(),
    title: partial?.title ?? template.title,
    message: partial?.message ?? template.message,
    type: partial?.type ?? template.type,
    priority: partial?.priority ?? template.priority,
    read: partial?.read ?? false,
    createdAt: partial?.createdAt ?? new Date(),
  };
}
