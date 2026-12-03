import { useEffect } from "react";
import { useLocalSearchParams } from "expo-router";

import { AssistantFab } from "@/components/assistant/AssistantFab";
import { BriefingHome } from "@/components/home/briefing/BriefingHome";
import { MosaicHome } from "@/components/home/mosaic/MosaicHome";
import { SummitHome } from "@/components/home/summit/SummitHome";
import { homeContent } from "@/data/portal2027";
import { useHomeDesign, useTheme } from "@/preferences/PreferencesProvider";
import type { HomeContent, HomeDesign } from "@/types/portal";

const DESIGNS: Record<
  HomeDesign,
  (props: { content: HomeContent }) => React.ReactElement
> = {
  summit: SummitHome,
  briefing: BriefingHome,
  mosaic: MosaicHome,
};

const isHomeDesign = (value: string | undefined): value is HomeDesign =>
  !!value && value in DESIGNS;

/**
 * Home. Three directions share one content model and one set of navigation
 * actions; only the presentation differs.
 *
 * Reviewers switch from More → Home design, by long-pressing the ARRS mark,
 * or with a link — `…/--/?design=briefing&theme=light` opens a specific
 * direction and scheme, which makes it easy to share one with management.
 */
export default function HomeScreen() {
  const { design, theme } = useLocalSearchParams<{
    design?: string;
    theme?: string;
  }>();
  const { homeDesign, setHomeDesign } = useHomeDesign();
  const { setScheme } = useTheme();

  useEffect(() => {
    if (isHomeDesign(design)) setHomeDesign(design);
    if (theme === "dark" || theme === "light") setScheme(theme);
    // Apply a link's params once per link, not on every preference change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [design, theme]);

  const Design = DESIGNS[homeDesign];
  return (
    <>
      <Design content={homeContent} />
      {/* Rayven floats over every design, above the tab bar. */}
      <AssistantFab mascot={homeContent.mascot} />
    </>
  );
}
