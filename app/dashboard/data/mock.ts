export const revenueData = [
  { month: "Jul", revenue: 9800, leads: 72, mrr: 8200 },
  { month: "Aug", revenue: 11200, leads: 81, mrr: 9100 },
  { month: "Sep", revenue: 10500, leads: 76, mrr: 8800 },
  { month: "Oct", revenue: 13100, leads: 94, mrr: 10200 },
  { month: "Nov", revenue: 14800, leads: 105, mrr: 11500 },
  { month: "Dec", revenue: 17200, leads: 118, mrr: 12800 },
  { month: "Jan", revenue: 12400, leads: 89, mrr: 10400 },
  { month: "Feb", revenue: 15800, leads: 112, mrr: 12100 },
  { month: "Mar", revenue: 14200, leads: 98, mrr: 11800 },
  { month: "Apr", revenue: 18900, leads: 134, mrr: 14200 },
  { month: "May", revenue: 22100, leads: 156, mrr: 16800 },
  { month: "Jun", revenue: 26400, leads: 178, mrr: 19800 },
];

export const revenueStats = {
  totalRevenue: 196500,
  mrr: 26400,
  arr: 316800,
  growthPercent: 23.4,
  avgDealSize: 1842,
  churnRate: 2.1,
  ltv: 8400,
  netRevenue: 24180,
  refunds: 420,
  newCustomers: 47,
  expansionRevenue: 6200,
};

export const userActivityData = [
  { day: "Mon", activeUsers: 1240, sessions: 3840, pageViews: 12400 },
  { day: "Tue", activeUsers: 1380, sessions: 4120, pageViews: 13800 },
  { day: "Wed", activeUsers: 1520, sessions: 4580, pageViews: 15200 },
  { day: "Thu", activeUsers: 1410, sessions: 4290, pageViews: 14100 },
  { day: "Fri", activeUsers: 1680, sessions: 5120, pageViews: 16800 },
  { day: "Sat", activeUsers: 980, sessions: 2890, pageViews: 9200 },
  { day: "Sun", activeUsers: 860, sessions: 2540, pageViews: 8100 },
];

export const hourlyActivityData = [
  { hour: "6am", users: 120 },
  { hour: "8am", users: 340 },
  { hour: "10am", users: 580 },
  { hour: "12pm", users: 720 },
  { hour: "2pm", users: 890 },
  { hour: "4pm", users: 1020 },
  { hour: "6pm", users: 780 },
  { hour: "8pm", users: 520 },
  { hour: "10pm", users: 280 },
];

export const aiInsights = [
  {
    id: "1",
    type: "opportunity" as const,
    title: "Etsy channel outperforming",
    description:
      "Etsy-sourced leads convert 2.4× higher than paid ads. Shift 15% of ad budget to Etsy automation.",
    impact: "high" as const,
    metric: "+$12.4k",
    confidence: 94,
  },
  {
    id: "2",
    type: "alert" as const,
    title: "Churn risk detected",
    description:
      "3 enterprise accounts show declining session frequency. Recommend proactive outreach this week.",
    impact: "medium" as const,
    metric: "3 accounts",
    confidence: 87,
  },
  {
    id: "3",
    type: "growth" as const,
    title: "MRR acceleration",
    description:
      "June MRR grew 23.4% MoM — fastest in 6 months. Expansion revenue drove 26% of new MRR.",
    impact: "high" as const,
    metric: "+23.4%",
    confidence: 99,
  },
  {
    id: "4",
    type: "optimization" as const,
    title: "Automation gap",
    description:
      "CRM sync is paused. Enabling could save ~4.2 hrs/week and improve lead response time by 18%.",
    impact: "medium" as const,
    metric: "4.2 hrs/wk",
    confidence: 91,
  },
];

export const channelData = [
  { name: "Organic", value: 34, color: "#22d3ee" },
  { name: "Paid", value: 28, color: "#a78bfa" },
  { name: "Referral", value: 22, color: "#e879f9" },
  { name: "Etsy", value: 16, color: "#34d399" },
];

export const funnelData = [
  { stage: "Visitors", count: 12400 },
  { stage: "Signups", count: 3200 },
  { stage: "Qualified", count: 890 },
  { stage: "Won", count: 214 },
];

export const leads = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah@atelier.co",
    company: "Atelier Studio",
    score: 92,
    status: "hot" as const,
    source: "Etsy",
    value: "$4,200",
    updated: "2h ago",
  },
  {
    id: "2",
    name: "Marcus Webb",
    email: "marcus@printlab.io",
    company: "PrintLab",
    score: 78,
    status: "warm" as const,
    source: "Organic",
    value: "$2,800",
    updated: "5h ago",
  },
  {
    id: "3",
    name: "Elena Rossi",
    email: "elena@craftbox.com",
    company: "CraftBox",
    score: 65,
    status: "warm" as const,
    source: "Paid",
    value: "$1,900",
    updated: "1d ago",
  },
  {
    id: "4",
    name: "James Okonkwo",
    email: "james@makerhq.dev",
    company: "MakerHQ",
    score: 45,
    status: "cold" as const,
    source: "Referral",
    value: "$950",
    updated: "2d ago",
  },
  {
    id: "5",
    name: "Priya Nair",
    email: "priya@loomart.in",
    company: "LoomArt",
    score: 88,
    status: "hot" as const,
    source: "Etsy",
    value: "$3,600",
    updated: "3h ago",
  },
  {
    id: "6",
    name: "Tom Bradley",
    email: "tom@signworks.co",
    company: "SignWorks",
    score: 52,
    status: "cold" as const,
    source: "Organic",
    value: "$1,200",
    updated: "4d ago",
  },
];

export const automations = [
  {
    id: "1",
    name: "Lead scoring pipeline",
    description: "Auto-score inbound leads with AI enrichment",
    active: true,
    runs: 1247,
    success: 98.2,
    lastRun: "12 min ago",
  },
  {
    id: "2",
    name: "Etsy trend alerts",
    description: "Notify when niche demand spikes above threshold",
    active: true,
    runs: 89,
    success: 100,
    lastRun: "1h ago",
  },
  {
    id: "3",
    name: "Follow-up sequences",
    description: "Send personalized emails to warm leads",
    active: true,
    runs: 456,
    success: 94.5,
    lastRun: "34 min ago",
  },
  {
    id: "4",
    name: "CRM sync — HubSpot",
    description: "Bidirectional sync of contacts and deals",
    active: false,
    runs: 0,
    success: 0,
    lastRun: "Paused",
  },
  {
    id: "5",
    name: "Weekly revenue report",
    description: "AI-generated summary delivered every Monday",
    active: true,
    runs: 24,
    success: 100,
    lastRun: "3d ago",
  },
];

export const automationLogs = [
  { time: "10:42", workflow: "Lead scoring", status: "success", detail: "47 leads processed" },
  { time: "10:28", workflow: "Etsy alerts", status: "success", detail: "3 niches flagged" },
  { time: "09:55", workflow: "Follow-up", status: "success", detail: "12 emails sent" },
  { time: "09:12", workflow: "Lead scoring", status: "success", detail: "31 leads processed" },
  { time: "08:40", workflow: "Follow-up", status: "warning", detail: "2 bounces detected" },
];

export type EtsyNiche = {
  keyword: string;
  volume: number;
  competition: "Low" | "Medium" | "High";
  trend: string;
  trendValue: number;
  avgPrice: string;
  score: number;
  difficulty: number;
  saturation: number;
  estRevenue: string;
  tags: string[];
};

export const etsyNiches: EtsyNiche[] = [
  {
    keyword: "minimalist wall art",
    volume: 48200,
    competition: "Medium",
    trend: "+18%",
    trendValue: 18,
    avgPrice: "$28",
    score: 87,
    difficulty: 52,
    saturation: 61,
    estRevenue: "$4.2k/mo",
    tags: ["decor", "printable"],
  },
  {
    keyword: "personalized pet portrait",
    volume: 62100,
    competition: "High",
    trend: "+24%",
    trendValue: 24,
    avgPrice: "$45",
    score: 79,
    difficulty: 78,
    saturation: 84,
    estRevenue: "$6.8k/mo",
    tags: ["custom", "gift"],
  },
  {
    keyword: "digital planner bundle",
    volume: 35800,
    competition: "Low",
    trend: "+12%",
    trendValue: 12,
    avgPrice: "$12",
    score: 91,
    difficulty: 34,
    saturation: 38,
    estRevenue: "$3.1k/mo",
    tags: ["digital", "productivity"],
  },
  {
    keyword: "cottagecore embroidery",
    volume: 19400,
    competition: "Low",
    trend: "+31%",
    trendValue: 31,
    avgPrice: "$38",
    score: 94,
    difficulty: 28,
    saturation: 32,
    estRevenue: "$2.9k/mo",
    tags: ["handmade", "trending"],
  },
  {
    keyword: "3d printed organizers",
    volume: 27600,
    competition: "Medium",
    trend: "+9%",
    trendValue: 9,
    avgPrice: "$22",
    score: 72,
    difficulty: 58,
    saturation: 55,
    estRevenue: "$2.4k/mo",
    tags: ["functional", "maker"],
  },
  {
    keyword: "wedding invitation template",
    volume: 41200,
    competition: "Medium",
    trend: "+15%",
    trendValue: 15,
    avgPrice: "$18",
    score: 85,
    difficulty: 48,
    saturation: 52,
    estRevenue: "$3.8k/mo",
    tags: ["digital", "events"],
  },
  {
    keyword: "macrame wall hanging",
    volume: 22800,
    competition: "Low",
    trend: "+22%",
    trendValue: 22,
    avgPrice: "$52",
    score: 88,
    difficulty: 36,
    saturation: 41,
    estRevenue: "$3.5k/mo",
    tags: ["boho", "handmade"],
  },
];

export const etsyHeatmapWeeks = ["W1", "W2", "W3", "W4", "W5", "W6"];

export const etsyHeatmapRows = [
  { label: "cottagecore embroidery", values: [58, 64, 70, 76, 84, 92] },
  { label: "digital planner", values: [45, 48, 52, 55, 58, 62] },
  { label: "pet portrait", values: [72, 74, 76, 78, 80, 82] },
  { label: "wall art", values: [50, 52, 54, 56, 59, 61] },
  { label: "macrame", values: [38, 42, 48, 55, 62, 68] },
  { label: "wedding templates", values: [55, 57, 58, 60, 63, 65] },
];

export const etsyAIRecommendations = [
  {
    id: "r1",
    type: "launch" as const,
    title: "Launch cottagecore embroidery kit",
    description:
      "Low difficulty (28/100) with +31% trend velocity. AI predicts 3.2× ROI vs category median in 90 days.",
    metric: "94 score",
    confidence: 96,
    cta: "View playbook",
  },
  {
    id: "r2",
    type: "pricing" as const,
    title: "Raise pet portrait base price",
    description:
      "Competitors average $52 while market clears at $45. Test $49–$54 tier with rush-delivery upsell.",
    metric: "+$8–$12",
    confidence: 89,
    cta: "Price analysis",
  },
  {
    id: "r3",
    type: "seo" as const,
    title: "Target long-tail planner keywords",
    description:
      "12 untapped phrases under 5k volume with <30% saturation. Bundle into existing listing SEO.",
    metric: "12 keywords",
    confidence: 92,
    cta: "Export keywords",
  },
  {
    id: "r4",
    type: "risk" as const,
    title: "Avoid saturated portrait sub-niche",
    description:
      "AI saturation index hit 84% for generic pet portraits. Pivot to breed-specific or memorial variants.",
    metric: "High risk",
    confidence: 87,
    cta: "See alternatives",
  },
];

export const etsyPageStats = {
  nichesTracked: 24,
  avgOpportunity: 84,
  topVolume: 62100,
  trendingUp: 5,
  avgDifficulty: 47,
  heatmapPeak: 92,
};

export const etsyTrendData = [
  { week: "W1", searches: 4200, sales: 890 },
  { week: "W2", searches: 4800, sales: 1020 },
  { week: "W3", searches: 5100, sales: 1180 },
  { week: "W4", searches: 5900, sales: 1340 },
  { week: "W5", searches: 6200, sales: 1510 },
  { week: "W6", searches: 6800, sales: 1680 },
];

export const etsyCompetitors = [
  { shop: "ArtisanPeak", listings: 342, reviews: 4.9, monthly: "~$18k" },
  { shop: "CozyCraftCo", listings: 128, reviews: 4.8, monthly: "~$9k" },
  { shop: "PixelNest", listings: 89, reviews: 4.7, monthly: "~$6k" },
];
