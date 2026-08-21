import { exploreContent } from '@/data/mockExploreData';
import { scheduleContent } from '@/data/mockScheduleData';
import type { ScheduleSession, ScheduleSpeaker } from '@/types/meeting';

/**
 * Prototype speaker profiles — the editorial layer over the speakers who
 * already exist in the schedule and explore mocks. The profile screen joins
 * this with those datasets at read time, so a speaker's session list always
 * reflects the actual meeting content rather than a duplicate.
 */

export interface SpeakerProfile {
  /** Matches the `name` used across the session mocks. */
  name: string;
  /** Clinical focus line, e.g. "Abdominal Imaging". */
  specialty: string;
  /** Editorial biography for the profile screen. */
  bio: string;
  /** Count of online posters authored (prototype figure). */
  posterCount: number;
}

const FALLBACK_BIO =
  'Faculty member presenting at the ARRS 2026 Annual Meeting. The full biography, ' +
  'disclosures, and publication list will appear when the meeting program is finalized.';

export const speakerProfiles: SpeakerProfile[] = [
  {
    name: 'Dr. Sarah Kim',
    specialty: 'Abdominal Imaging',
    posterCount: 6,
    bio:
      'Sarah Kim leads the body imaging division at Radiology Associates, where her ' +
      'work centers on acute abdominal CT and imaging of the post-surgical abdomen. ' +
      'She has taught the acute abdomen course at ARRS for five consecutive meetings ' +
      'and co-authors the society’s emergency imaging casebook.',
  },
  {
    name: 'Dr. Alana Whitfield',
    specialty: 'Abdominal & Oncologic Imaging',
    posterCount: 4,
    bio:
      'Alana Whitfield is a professor of radiology at the University of Washington ' +
      'focused on hepatobiliary MRI and treatment-response assessment. Her group’s ' +
      'LI-RADS outcome studies have shaped current reporting guidance, and she serves ' +
      'on the ARRS education committee.',
  },
  {
    name: 'Dr. James Chen',
    specialty: 'Musculoskeletal Imaging',
    posterCount: 5,
    bio:
      'James Chen practices musculoskeletal radiology at Stanford Medicine, where he ' +
      'directs the image-guided intervention fellowship. His hands-on ultrasound ' +
      'workshops are among the most attended at the meeting, and his research covers ' +
      'injection accuracy and post-procedure imaging.',
  },
  {
    name: 'Dr. Priya Raman',
    specialty: 'Artificial Intelligence in Imaging',
    posterCount: 8,
    bio:
      'Priya Raman leads the clinical AI program at Mass General Brigham, evaluating ' +
      'detection and triage models in day-to-day abdominal CT practice. She speaks ' +
      'widely on the evidence bar for deploying AI in the reading room and chairs ' +
      'this year’s AI scientific track.',
  },
];

/** A speaker's session with the editorial day line the details screen shows. */
export interface SpeakerSession {
  session: ScheduleSession;
  dayTitle: string;
}

/**
 * Resolves everything the profile screen renders for one speaker: identity
 * from the session mocks, editorial profile from this module, and their
 * sessions gathered across the schedule and Explore's recommendations.
 */
export function findSpeakerProfile(name?: string): {
  speaker: ScheduleSpeaker;
  profile: SpeakerProfile;
  sessions: SpeakerSession[];
} {
  const sessions: SpeakerSession[] = [];
  let speaker: ScheduleSpeaker | undefined;

  for (const day of scheduleContent.days) {
    for (const session of day.sessions) {
      if (session.speaker?.name === name) {
        speaker ??= session.speaker;
        sessions.push({ session, dayTitle: day.title });
      }
    }
  }
  for (const recommended of exploreContent.recommended) {
    if (recommended.speaker?.name === name && !sessions.some((s) => s.session.id === recommended.id)) {
      speaker ??= recommended.speaker;
      sessions.push({ session: recommended, dayTitle: recommended.dayTitle });
    }
  }
  speaker ??= exploreContent.popularSpeakers.find((entry) => entry.name === name);

  const profile = speakerProfiles.find((entry) => entry.name === name) ?? {
    name: name ?? 'ARRS Faculty',
    specialty: 'ARRS 2026 Faculty',
    posterCount: 0,
    bio: FALLBACK_BIO,
  };

  return {
    speaker: speaker ?? { name: profile.name },
    profile,
    sessions,
  };
}
