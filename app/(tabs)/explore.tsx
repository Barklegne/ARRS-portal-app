import { SCHEDULE_DESIGNS } from "@/components/program/scheduleDesigns";
import { useProgramSchedule } from "@/components/program/useProgramSchedule";
import { program2027 } from "@/data/program2027";
import { useScheduleDesign } from "@/preferences/PreferencesProvider";

/**
 * Sessions — the full program in the same design as My Schedule, always
 * showing the Full Schedule. Ticking a session here adds it to My Schedule.
 */
export default function SessionsScreen() {
  const { scheduleDesign } = useScheduleDesign();
  const schedule = useProgramSchedule(program2027, { lockedScope: "full" });

  const Design = SCHEDULE_DESIGNS[scheduleDesign];
  return <Design program={program2027} schedule={schedule} />;
}
