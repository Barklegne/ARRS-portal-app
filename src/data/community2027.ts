import type { DonorsContent, SponsorsContent } from "@/types/portal";

/**
 * Sponsors and the Donor Wall. The sponsor list is carried over from the
 * 2026 meeting until 2027 partners are confirmed; donor tributes are from
 * the ARRS Donor Wall. Donor portraits are SAMPLE headshots for the
 * prototype, not the donors' photos — replace them with the real portraits
 * before anyone outside the team sees this. Sponsor logos are optional;
 * monograms stand in until the files are supplied.
 */
export const sponsorsContent: SponsorsContent = {
  eyebrow: "ARRS 2027 · Thank you",
  title: "Our Sponsors",
  thanks:
    "A special thank you to the partners who make the ARRS 2027 Annual Meeting possible.",
  sponsors: [
    {
      id: "azurity",
      name: "Azurity Pharmaceuticals",
      descriptor: "Pharmaceuticals",
      monogram: "Az",
      hue: "#5B54B8",
      url: "https://www.azurity.com",
    },
    {
      id: "bayer",
      name: "Bayer",
      descriptor: "Radiology & life sciences",
      monogram: "B",
      hue: "#1D9AD6",
      url: "https://www.bayer.com",
    },
    {
      id: "blue-earth",
      name: "Blue Earth Diagnostics, Inc.",
      descriptor: "Molecular imaging · A Bracco company",
      monogram: "BE",
      hue: "#2F5DA8",
      url: "https://www.blueearthdiagnostics.com",
    },
    {
      id: "boehringer",
      name: "Boehringer Ingelheim Pharmaceuticals",
      descriptor: "Pharmaceuticals",
      monogram: "BI",
      hue: "#2E9E5B",
      url: "https://www.boehringer-ingelheim.com",
    },
    {
      id: "lilly",
      name: "Eli Lilly",
      descriptor: "Pharmaceuticals",
      monogram: "L",
      hue: "#C8302B",
      url: "https://www.lilly.com",
    },
    {
      id: "insmed",
      name: "Insmed",
      descriptor: "Biopharmaceuticals",
      monogram: "In",
      hue: "#4B3592",
      url: "https://www.insmed.com",
    },
    {
      id: "midwest",
      name: "Midwest Radiology",
      descriptor: "Radiology practice",
      monogram: "MR",
      hue: "#2D6FB3",
      url: "https://www.midwestradiology.com",
    },
  ],
};

export const donorsContent: DonorsContent = {
  eyebrow: "The Roentgen Fund®",
  title: "Donor Wall",
  thanks:
    "Thank you to these contributors whose outstanding generosity to The Roentgen Fund® supports the future of radiology.",
  fund: "The Roentgen Fund®",
  giveLabel: "Give to the Roentgen Fund",
  giveUrl: "https://arrs.org",
  medal: require("@/assets/images/brand/roentgen-medal.png"),
  donors: [
    {
      id: "costello",
      name: "Philip Costello, MD",
      portrait: require("@/assets/images/speaker-james-chen.webp"),
      quote:
        "Donations to the Roentgen Fund play a critical role in the career development of young radiologists whose ideas will have a significant impact on the future of our specialty. It is a privilege to be part of an organization that values both education and research by supporting these individuals. I hope my continued donations play a small part in the success of their endeavors.",
    },
    {
      id: "parker",
      name: "Mark S. Parker, MD",
      portrait: require("@/assets/images/samples/headshot-sample-1.jpg"),
      quote:
        'I have always considered the ARRS to be "my personal and professional society". The ARRS is the very first society that welcomed me to diagnostic radiology during my residency training and later afforded me my very first lecture opportunity at a national meeting. The ARRS has continued to provide many opportunities to enhance my professional growth as an academic radiologist throughout my career. It is a true privilege to be a long-standing member of our society. Cindy, my wife, and I are honored to support the Educational, Scientific and Research goals of the ARRS as our society continues its mission to advance excellence in medicine through radiologic imaging. We hope our contributions to the Roentgen Fund will afford young radiologists in-training and junior faculty opportunities to positively shape the growth of our specialty for many years.',
      dedications: [
        "In memory of my grandparents Benjamin and Evelyn Parker, Byron and Helen Costomiris.",
        "In honor of my parents, Al & Phyllis Parker. My sincere gratitude for their many sacrifices and support of my career.",
      ],
    },
    {
      id: "paulson",
      name: "Erik K. Paulson, MD",
      portrait: require("@/assets/images/attendee-avatar.webp"),
      quote:
        "I eagerly donate to The Roentgen Fund because it advances our field by investing in our emerging leaders and researchers. The Fund provides support for impactful innovations in radiology education, creates leadership opportunities for our best teachers and mentors, and provides dedicated funding for innovative research that has the potential to change the way radiology is practiced.",
    },
  ],
};
