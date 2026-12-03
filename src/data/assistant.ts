/**
 * Rayven assistant — prototype content. The assistant is UI only: replies
 * are canned by suggestion, with a friendly fallback for anything typed.
 * In production these would come from the assistant service.
 */

import type { Feather } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

export interface AssistantSuggestion {
  id: string;
  icon: ComponentProps<typeof Feather>['name'];
  prompt: string;
  reply: string;
}

export const assistantGreeting = (firstName: string) =>
  `Hi ${firstName}! I'm Rayven, your guide to ARRS 2027 in Denver. Ask me about sessions, rooms, CME credit, or Discover Roentgen.`;

export const assistantSuggestions: AssistantSuggestion[] = [
  {
    id: 'schedule',
    icon: 'calendar',
    prompt: 'Where is my next session?',
    reply: 'Your saved sessions live in My Schedule — tap the calendar in the tab bar to see what’s next and where.',
  },
  {
    id: 'cme',
    icon: 'award',
    prompt: 'How do I claim CME credit?',
    reply: 'Open Claim Credit on Home. You’ll see the credits you’ve claimed so far and can download your certificates.',
  },
  {
    id: 'discover',
    icon: 'compass',
    prompt: 'What is Discover Roentgen?',
    reply: 'It’s the meeting game: explore the exhibit hall, collect stamps, and win prizes in Denver. Tap Play now on Home to start.',
  },
  {
    id: 'lunch',
    icon: 'coffee',
    prompt: 'Where can I get lunch?',
    reply: 'Lunch Symposia are listed under In Person on Home — industry-hosted sessions with lunch included.',
  },
];

export const assistantFallback =
  'I’m still learning! Full answers arrive before the meeting opens in May. Try one of the suggestions in the meantime.';

/** How long Rayven "types" before a reply appears. */
export const ASSISTANT_REPLY_DELAY_MS = 900;
