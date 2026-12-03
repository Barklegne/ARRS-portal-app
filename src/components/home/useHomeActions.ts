import { useRouter } from 'expo-router';

import type { PortalDestination } from '@/types/portal';

/**
 * Navigation intent shared by every Home design, so the three layouts differ
 * only in presentation — never in where a tap goes.
 */
export function useHomeActions() {
  const router = useRouter();

  return {
    openDestination: (destination: PortalDestination) => router.push(destination.href),
    openSearch: () => router.push('/search'),
    openProfile: () => router.push('/profile'),
  };
}
