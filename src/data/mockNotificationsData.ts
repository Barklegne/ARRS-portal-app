import type { NotificationItem } from '@/types/meeting';

/**
 * The attendee's lightweight notification inbox, shaped like a
 * `GET /notifications` response. A professional conference utility, not a
 * social feed — a handful of timely, meeting-relevant items.
 */
export const notificationItems: NotificationItem[] = [
  {
    id: 'notif-up-next',
    eyebrow: 'Up next',
    title: 'Abdominal Imaging Advances',
    detail: 'Starts in 25 min · Room 301',
    icon: 'clock',
    unread: true,
    href: '/schedule',
  },
  {
    id: 'notif-room-change',
    eyebrow: 'Schedule update',
    title: 'MSK Imaging: Precision and Outcomes',
    detail: 'Room updated to 210',
    icon: 'calendar',
    unread: true,
    href: '/schedule',
  },
  {
    id: 'notif-cme',
    eyebrow: 'CME',
    title: 'CME progress',
    detail: 'You have earned 18 of 32 available CME credits.',
    icon: 'award',
    unread: false,
    href: { pathname: '/coming-soon', params: { id: 'claim-credit' } },
  },
  {
    id: 'notif-posters',
    eyebrow: 'ARRS 2027',
    title: 'New posters available',
    detail: 'New posters are now available to explore.',
    icon: 'layers',
    unread: false,
    href: '/explore',
  },
];

/** Drives the masthead avatar's gold dot and Profile's "N new" detail. */
export const unreadNotificationCount = notificationItems.filter((item) => item.unread).length;
