import { useEffect } from "react";
import { useLocalSearchParams } from "expo-router";

import {
  isScheduleDesign,
  SCHEDULE_DESIGNS,
} from "@/components/program/scheduleDesigns";
import { useProgramSchedule } from "@/components/program/useProgramSchedule";
import { program2027 } from "@/data/program2027";
import { useScheduleDesign } from "@/preferences/PreferencesProvider";

/**
 * My Schedule. Three directions share one program and one piece of state —
 * owned here, so switching designs keeps the attendee's day and filters.
 * Switch from More → My Schedule design, or with a link:
 * `…/--/schedule?design=worklist`.
 */
export default function ScheduleScreen() {
  const { design } = useLocalSearchParams<{ design?: string }>();
  const { scheduleDesign, setScheduleDesign } = useScheduleDesign();
  const schedule = useProgramSchedule(program2027);

  useEffect(() => {
    if (isScheduleDesign(design)) setScheduleDesign(design);
    // Apply a link's design once per link.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [design]);

  const Design = SCHEDULE_DESIGNS[scheduleDesign];
  return <Design program={program2027} schedule={schedule} />;
}
