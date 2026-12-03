import { useRouter } from "expo-router";

import type { ProgramSession, SessionAction } from "@/types/program";

/**
 * Where a session's actions lead, shared by every schedule design. On-Demand
 * opens the player; Claim Credit and eBook are previews in the prototype.
 */
export function useSessionNavigation() {
  const router = useRouter();

  return {
    runAction: (action: SessionAction, session: ProgramSession) => {
      if (action === "on-demand") {
        router.push("/player");
        return;
      }
      router.push({
        pathname: "/coming-soon",
        params:
          action === "claim-credit"
            ? {
                title: "Claim Credit",
                description: `Claim ${session.credits ?? 0} CME credits for ${session.code ?? session.title} once the session ends.`,
              }
            : {
                title: "Course eBook",
                description: `Slides and handouts for ${session.code ?? session.title} will be available here.`,
              },
      });
    },
    openRoom: (session: ProgramSession) =>
      router.push({
        pathname: "/room-map",
        params: { room: session.location.room },
      }),
    rateSpeakers: () =>
      router.push({
        pathname: "/coming-soon",
        params: {
          title: "Rate Speakers",
          description:
            "Rate each session’s faculty after it ends — your feedback shapes next year’s program.",
        },
      }),
  };
}
