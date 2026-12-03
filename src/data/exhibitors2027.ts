import type { ExhibitorsContent } from "@/types/portal";

/**
 * Connection Quad exhibitors — carried over from the 2026 exhibitor list
 * until 2027 booths are assigned. Logo files are optional; each plate shows a
 * brand-coloured wordmark until one is supplied.
 */
export const exhibitorsContent: ExhibitorsContent = {
  eyebrow: "Connection Quad · Exhibit hall",
  title: "Exhibitors",
  intro:
    "Meet the companies shaping radiology — AI, contrast, teleradiology and more.",
  hours: "Open Sun – Tue · 9:00 AM – 4:30 PM MT",
  productTypes: [
    "AI",
    "Pharmaceuticals",
    "Contrast & imaging",
    "Teleradiology",
    "Cardiac imaging",
    "Society",
  ],
  exhibitors: [
    {
      id: "a2z",
      name: "a2z Radiology AI",
      wordmark: "a2z",
      hue: "#4B5BE0",
      productType: "AI",
      booth: "109",
    },
    {
      id: "arrs",
      name: "ARRS — Your Medical Imaging Society",
      wordmark: "ARRS",
      hue: "#1C4FA0",
      productType: "Society",
      booth: "215",
    },
    {
      id: "azurity",
      name: "Azurity Pharmaceuticals",
      wordmark: "azurity",
      hue: "#5B54B8",
      productType: "Pharmaceuticals",
      booth: "201",
    },
    {
      id: "boehringer",
      name: "Boehringer Ingelheim",
      wordmark: "Boehringer",
      hue: "#2E9E5B",
      productType: "Pharmaceuticals",
      booth: "200",
    },
    {
      id: "bracco",
      name: "Bracco",
      wordmark: "BRACCO",
      hue: "#2F5DA8",
      productType: "Contrast & imaging",
      booth: "208",
    },
    {
      id: "experity",
      name: "Experity Teleradiology",
      wordmark: "EXPERITY",
      hue: "#1E2A4A",
      productType: "Teleradiology",
      booth: "210",
    },
    {
      id: "frontier",
      name: "Frontier Radiology",
      wordmark: "Frontier",
      hue: "#0E1A5C",
      productType: "Teleradiology",
      booth: "205",
    },
    {
      id: "heartflow",
      name: "Heartflow",
      wordmark: "Heartflow",
      hue: "#7A3FB0",
      productType: "Cardiac imaging",
      booth: "T4",
    },
  ],
};
