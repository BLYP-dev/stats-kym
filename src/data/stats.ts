// Global phone production and e-waste statistics
// All figures are extrapolated from published annual estimates
// This is static data - no API calls or scraping

export const STATS = {
  // Phone production
  phonesProducedAnnually: 1_400_000_000, // 1.4 billion per year
  phonesProducedDaily: 3_835_616,
  phonesProducedPerMinute: 2_664,
  phonesProducedPerSecond: 44.39,

  // Phones falling out of use
  phonesDiscardedAnnually: 5_300_000_000, // 5.3 billion per year
  phonesDiscardedDaily: 14_520_548,
  phonesDiscardedPerMinute: 10_084,
  phonesDiscardedPerSecond: 168.06,

  // E-waste
  ewasteGeneratedAnnually: 62_000_000, // tonnes
  ewasteRecycledRate: 0.223, // 22.3%
  ewasteNotRecycledRate: 0.777, // 77.7%
  ewasteProjected2030: 82_000_000, // tonnes
  ewasteTonnesPerSecond: 1.966, // 62M / 365 / 24 / 60 / 60

  // Refurbished phones CTA
  refurbishedUrl: "https://www.knowyourmobile.com/refurbished/",

  // Sources
  sources: [
    {
      title: "IDC Worldwide Smartphone Shipments Forecast",
      url: "https://my.idc.com/getdoc.jsp?containerId=prUS53965725",
      detail: "1.25 billion smartphones forecast for 2025",
    },
    {
      title: "Global E-waste Monitor 2024",
      url: "https://ewastemonitor.info/the-global-e-waste-monitor-2024/",
      detail: "Comprehensive global e-waste data and projections",
    },
    {
      title: "ITU Global E-waste Monitor 2024",
      url: "https://www.itu.int/en/ITU-D/Environment/Pages/Publications/The-Global-E-waste-Monitor-2024.aspx",
      detail: "Official UN publication on global e-waste",
    },
  ],

  // Methodology
  methodology: {
    production:
      "Smartphone shipment data is used as a proxy for global production. The 1.4 billion annual figure is derived from IDC forecasts and represents the midpoint of estimated global production.",
    discarded:
      'The 5.3 billion "phones falling out of use" estimate comes from the Global E-waste Monitor and represents devices reaching end-of-life. This does not mean all devices go directly to landfill—many are stored, resold, reused, or recycled.',
    ewaste:
      "Global e-waste figures come from the ITU Global E-waste Monitor 2024. The 22.3% formally recycled rate reflects documented recycling; the remaining 77.7% enters informal recycling, storage, or waste streams.",
    counters:
      "All counters are extrapolations from annual estimates. Page-load counters calculate seconds since midnight (today counters) or Jan 1 (year counters) and multiply by per-second rates. Session counters display phones produced/discarded since you opened this page.",
  },
};

export type StatsType = typeof STATS;
