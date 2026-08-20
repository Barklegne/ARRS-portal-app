import type { ScheduleContent, ScheduleSpeaker } from '@/types/meeting';

/**
 * Prototype content for My Schedule — shaped like a `GET /schedule` response,
 * so swapping in the real meeting API is a data-layer change only.
 *
 * Statuses are authored against the fictional meeting clock below (Wednesday,
 * 10:05 AM), never the device clock, so the approved demo state — "Advances
 * in Abdominal Imaging" up next, starting in 25 minutes — is deterministic.
 */

const speakers = {
  sarahKim: {
    name: 'Dr. Sarah Kim',
    organization: 'Radiology Associates',
    avatar: require('@/assets/images/speaker-sarah-kim.webp'),
  },
  alanaWhitfield: {
    name: 'Dr. Alana Whitfield',
    organization: 'University of Washington',
    avatar: require('@/assets/images/speaker-alana-whitfield.webp'),
  },
  jamesChen: {
    name: 'Dr. James Chen',
    organization: 'Stanford Medicine',
    avatar: require('@/assets/images/speaker-james-chen.webp'),
  },
  priyaRaman: {
    name: 'Dr. Priya Raman',
    organization: 'Mass General Brigham',
    avatar: require('@/assets/images/speaker-priya-raman.webp'),
  },
} satisfies Record<string, ScheduleSpeaker>;

export const scheduleContent: ScheduleContent = {
  clock: '10:05 AM',
  defaultDayId: 'wed-15',

  days: [
    {
      id: 'sun-12',
      weekday: 'Sun',
      dayOfMonth: 12,
      title: 'Sunday, April 12',
      sessions: [
        {
          id: 'sch-sun-1',
          title: 'Emergency Radiology: The Overnight Read',
          startTime: '8:30 AM',
          durationMinutes: 60,
          room: 'Room 204',
          speaker: speakers.priyaRaman,
          category: 'Educational',
          kind: 'session',
          status: 'completed',
          saved: false,
        },
        {
          id: 'sch-sun-2',
          title: 'Hands-On Ultrasound-Guided Intervention',
          startTime: '10:00 AM',
          durationMinutes: 90,
          room: 'Room 112',
          speaker: speakers.jamesChen,
          category: 'Workshop',
          kind: 'session',
          status: 'completed',
          saved: true,
        },
        {
          id: 'sch-sun-3',
          title: 'Opening Industry Symposium',
          startTime: '12:30 PM',
          durationMinutes: 75,
          room: 'Grand Ballroom',
          sponsor: 'Sponsored by Siemens Healthineers',
          category: 'Symposium',
          kind: 'event',
          status: 'completed',
          saved: false,
        },
      ],
    },
    {
      id: 'mon-13',
      weekday: 'Mon',
      dayOfMonth: 13,
      title: 'Monday, April 13',
      sessions: [
        {
          id: 'sch-mon-1',
          title: 'Neuroradiology: Stroke Imaging Update',
          startTime: '9:00 AM',
          durationMinutes: 60,
          room: 'Room 305',
          speaker: speakers.alanaWhitfield,
          category: 'Educational',
          kind: 'session',
          status: 'completed',
          saved: false,
        },
        {
          id: 'sch-mon-2',
          title: 'Breast Imaging: Screening Controversies',
          startTime: '11:00 AM',
          durationMinutes: 60,
          room: 'Room 203',
          speaker: speakers.sarahKim,
          category: 'Educational',
          kind: 'session',
          status: 'completed',
          saved: true,
        },
        {
          id: 'sch-mon-3',
          title: 'AI in Radiology: From Model to Workflow',
          startTime: '1:30 PM',
          durationMinutes: 60,
          room: 'Ballroom B',
          speaker: speakers.priyaRaman,
          category: 'Educational',
          kind: 'session',
          status: 'completed',
          saved: false,
        },
        {
          id: 'sch-mon-4',
          title: 'Quality & Safety in the Reading Room',
          startTime: '4:00 PM',
          durationMinutes: 45,
          room: 'Room 210',
          speaker: speakers.jamesChen,
          category: 'Educational',
          kind: 'session',
          status: 'completed',
          saved: false,
        },
      ],
    },
    {
      id: 'tue-14',
      weekday: 'Tue',
      dayOfMonth: 14,
      title: 'Tuesday, April 14',
      sessions: [
        {
          id: 'sch-tue-1',
          title: 'Chest Imaging: Interstitial Lung Disease',
          startTime: '8:45 AM',
          durationMinutes: 60,
          room: 'Room 301',
          speaker: speakers.alanaWhitfield,
          category: 'Educational',
          kind: 'session',
          status: 'completed',
          saved: false,
        },
        {
          id: 'sch-tue-2',
          title: 'Interventional Radiology Case Review',
          startTime: '10:30 AM',
          durationMinutes: 90,
          room: 'Room 118',
          speaker: speakers.jamesChen,
          category: 'Workshop',
          kind: 'session',
          status: 'completed',
          saved: false,
        },
        {
          id: 'sch-tue-3',
          title: 'Lunch Symposia',
          startTime: '12:00 PM',
          durationMinutes: 75,
          room: 'Grand Ballroom',
          sponsor: 'Sponsored by Philips Healthcare',
          category: 'Symposium',
          kind: 'event',
          status: 'completed',
          saved: false,
        },
        {
          id: 'sch-tue-4',
          title: 'On-Demand Highlights: Best of ARRS',
          startTime: '3:00 PM',
          durationMinutes: 45,
          room: 'Theater 2',
          speaker: speakers.priyaRaman,
          category: 'On demand',
          kind: 'session',
          status: 'completed',
          saved: true,
        },
      ],
    },
    {
      id: 'wed-15',
      weekday: 'Wed',
      dayOfMonth: 15,
      title: 'Wednesday, April 15',
      sessions: [
        {
          id: 'sch-wed-1',
          title: 'Pediatric Dose Reduction in CT: Practical Strategies',
          startTime: '9:00 AM',
          durationMinutes: 60,
          room: 'Room 201',
          speaker: speakers.sarahKim,
          category: 'Educational',
          kind: 'session',
          status: 'upcoming',
          saved: false,
          description:
            'Practical, protocol-level strategies for lowering pediatric CT dose without ' +
            'sacrificing diagnostic confidence — kVp selection, iterative reconstruction, ' +
            'and the conversations that bring technologists and families along.',
        },
        {
          id: 'sch-wed-2',
          title: 'Advances in Abdominal Imaging',
          startTime: '10:30 AM',
          durationMinutes: 60,
          room: 'Room 301',
          speaker: speakers.alanaWhitfield,
          category: 'Educational',
          kind: 'session',
          status: 'up-next',
          statusDetail: 'Starts in 25 min',
          saved: true,
          description:
            'A case-based tour of what changed in abdominal imaging this year: dual-energy ' +
            'protocols for incidental lesions, LI-RADS in practice, and where quantitative ' +
            'MRI is genuinely ready for the reading room.',
        },
        {
          id: 'sch-wed-3',
          title: 'Lunch Symposia',
          startTime: '12:00 PM',
          durationMinutes: 75,
          room: 'Grand Ballroom',
          sponsor: 'Sponsored by GE HealthCare',
          category: 'Symposium',
          kind: 'event',
          status: 'upcoming',
          saved: false,
          description:
            'A hosted lunch symposium on deep-learning reconstruction across CT and MR — ' +
            'lunch is provided, seating is first come, first served.',
        },
        {
          id: 'sch-wed-4',
          title: 'MSK Imaging: Precision and Outcomes',
          startTime: '3:15 PM',
          durationMinutes: 60,
          room: 'Room 210',
          speaker: speakers.jamesChen,
          category: 'Educational',
          kind: 'session',
          status: 'upcoming',
          saved: false,
          description:
            'Outcome-driven musculoskeletal imaging: which advanced sequences change ' +
            'management, when precision adds value, and how to report it so surgeons act on it.',
        },
        // Completed despite the earlier "upcoming" entries: an on-demand
        // recording the attendee already finished — and the approved
        // reference state for the green completed treatment.
        {
          id: 'sch-wed-5',
          title: 'AI in the Reading Room: Evidence to Practice',
          startTime: '4:30 PM',
          durationMinutes: 60,
          room: 'Room 302',
          category: 'On demand',
          kind: 'session',
          status: 'completed',
          saved: false,
        },
      ],
    },
  ],
};
