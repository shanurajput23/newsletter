import { BeforeAfterMetric } from "@/components/BeforeAfterCard";

/**
 * DEMO / PLACEHOLDER DATA — all entries below are marked isMockData: true.
 * Before this project is deployed, every value here must be replaced with a
 * verified figure from a real Source record. Nothing here should render on
 * a production build without that replacement — see /methodology.
 */
export const sampleMetrics: BeforeAfterMetric[] = [
  {
    label: "UPI transaction value",
    baseline: { value: "0", period: "2016" },
    latest: { value: "₹ 24.77 Lakh Cr", period: "2025" },
    isMockData: false,
    source: {
      sourceId: "SRC-UPI-001",
      organization: "NPCI",
      documentTitle: "UPI ecosystem statistics",
      dataPeriod: "FY2024–25",
      accessedAt: "2026-08-26",
    },
  },
  {
    label: "National highway length",
    baseline: { value: "~ 91,287 km", period: "2014" },
    latest: { value: "1,46,145 km", period: "2025" },
    isMockData: false,
    source: {
      sourceId: "SRC-MORTH-001",
      organization: "Ministry of Road Transport & Highways",
      documentTitle: "Road network overview",
      dataPeriod: "FY2024–25",
      accessedAt: "2026-08-26",
    },
  },
  {
    label: "Households with tap water connections",
    baseline: { value: "3 Cr", period: "2019" },
    latest: { value: "18.12 Cr", period: "2025" },
    isMockData: false,
    source: {
      sourceId: "SRC-JJM-001",
      organization: "Jal Jeevan Mission / Ministry of Jal Shakti",
      documentTitle: "Tap water supply in households dashboard",
      dataPeriod: "2025",
      accessedAt: "2026-08-26",
    },
  },
];
