import type { ScheduleCategory, ScheduleSession } from '@/types/meeting';

/**
 * The prototype's filter model. `categories` empty means "all categories";
 * `status` folds the featured states into "upcoming" — an attendee filtering
 * their day thinks in past/ahead, not in presentation states.
 */
export interface ScheduleFilters {
  status: 'all' | 'upcoming' | 'completed';
  categories: ScheduleCategory[];
  savedOnly: boolean;
}

export const defaultScheduleFilters: ScheduleFilters = {
  status: 'all',
  categories: [],
  savedOnly: false,
};

export const scheduleCategories: ScheduleCategory[] = [
  'Educational',
  'Symposium',
  'Workshop',
  'On demand',
];

export function isDefaultFilters(filters: ScheduleFilters): boolean {
  return filters.status === 'all' && filters.categories.length === 0 && !filters.savedOnly;
}

export function filterSessions(
  sessions: ScheduleSession[],
  filters: ScheduleFilters,
  savedIds: ReadonlySet<string>,
): ScheduleSession[] {
  return sessions.filter((session) => {
    if (filters.status === 'completed' && session.status !== 'completed') return false;
    if (filters.status === 'upcoming' && session.status === 'completed') return false;
    if (filters.categories.length > 0 && !filters.categories.includes(session.category))
      return false;
    if (filters.savedOnly && !savedIds.has(session.id)) return false;
    return true;
  });
}
