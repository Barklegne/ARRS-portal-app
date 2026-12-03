import type { ReactElement } from "react";

import type { ProgramContent, ScheduleDesign } from "@/types/program";

import { AgendaSchedule } from "./agenda/AgendaSchedule";
import { TimelineSchedule } from "./timeline/TimelineSchedule";
import type { ProgramSchedule } from "./useProgramSchedule";
import { WorklistSchedule } from "./worklist/WorklistSchedule";

/** The three schedule designs, shared by the My Schedule and Sessions tabs. */
export const SCHEDULE_DESIGNS: Record<
  ScheduleDesign,
  (props: {
    program: ProgramContent;
    schedule: ProgramSchedule;
  }) => ReactElement
> = {
  agenda: AgendaSchedule,
  timeline: TimelineSchedule,
  worklist: WorklistSchedule,
};

export const isScheduleDesign = (
  value: string | undefined,
): value is ScheduleDesign => !!value && value in SCHEDULE_DESIGNS;
