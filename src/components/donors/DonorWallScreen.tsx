import { useEffect } from "react";
import { useLocalSearchParams } from "expo-router";

import { ContentScreen } from "@/components/content/ContentScreen";
import { donorsContent } from "@/data/community2027";
import { useDonorsDesign } from "@/preferences/PreferencesProvider";
import type { DonorsDesign } from "@/types/portal";

import { DonorEditorial } from "./DonorEditorial";
import { DonorWallOfHonor } from "./DonorWallOfHonor";

const isDonorsDesign = (value: string | undefined): value is DonorsDesign =>
  value === "wall" || value === "editorial";

/**
 * The Donor Wall, opened from the Home card: tributes from contributors to
 * The Roentgen Fund®. Two directions — A "Wall of Honor" and B "Editorial" —
 * switch from More, or with `…/--/donor-wall?design=editorial`.
 */
export function DonorWallScreen() {
  const { design } = useLocalSearchParams<{ design?: string }>();
  const { donorsDesign, setDonorsDesign } = useDonorsDesign();

  useEffect(() => {
    if (isDonorsDesign(design)) setDonorsDesign(design);
    // Apply a link's design once per link.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [design]);

  return (
    <ContentScreen label="ARRS 2027 · Community" warm>
      {donorsDesign === "wall" ? (
        <DonorWallOfHonor content={donorsContent} />
      ) : (
        <DonorEditorial content={donorsContent} />
      )}
    </ContentScreen>
  );
}
