import { NextResponse } from "next/server";

const NEWS_API_BASE = "https://newsapi.org/v2";
const HN_API_BASE = "https://hn.algolia.com/api/v1";
const DEFAULT_PAGE_SIZE = 9;
const MAX_TOTAL_RESULTS = 90; // Cap totalResults so max pages = 10

// Curated Unsplash editorial/news photos for HackerNews articles
const HACKERNEWS_UNSPLASH_IMAGES = [
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=450&fit=crop", // Newspapers
  "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800&h=450&fit=crop", // News stack
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=450&fit=crop", // City night
  "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&h=450&fit=crop", // Technology
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop", // Data center
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=450&fit=crop", // Code
  "https://images.unsplash.com/photo-1531482615713-2afd69de0c85?w=800&h=450&fit=crop", // Abstract tech
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=450&fit=crop", // Circuit board
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=450&fit=crop", // Office
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=450&fit=crop", // Business
  "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=450&fit=crop", // Sports
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=450&fit=crop", // Health
  "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=450&fit=crop", // Science
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=450&fit=crop", // Entertainment
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=450&fit=crop", // Globe
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=450&fit=crop", // Journalism
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=450&fit=crop", // Books/library
  "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=450&fit=crop", // Sky/clouds
];

// Mock data fallback - same as client-side
const CATEGORY_MOCK_IMAGES = {
  general: [
    "https://picsum.photos/seed/news-general-1/800/450",
    "https://picsum.photos/seed/news-general-2/800/450",
    "https://picsum.photos/seed/news-general-3/800/450",
    "https://picsum.photos/seed/news-general-4/800/450",
    "https://picsum.photos/seed/news-general-5/800/450",
    "https://picsum.photos/seed/news-general-6/800/450",
    "https://picsum.photos/seed/news-general-7/800/450",
    "https://picsum.photos/seed/news-general-8/800/450",
    "https://picsum.photos/seed/news-general-9/800/450",
  ],
  technology: [
    "https://picsum.photos/seed/news-tech-1/800/450",
    "https://picsum.photos/seed/news-tech-2/800/450",
    "https://picsum.photos/seed/news-tech-3/800/450",
    "https://picsum.photos/seed/news-tech-4/800/450",
    "https://picsum.photos/seed/news-tech-5/800/450",
    "https://picsum.photos/seed/news-tech-6/800/450",
    "https://picsum.photos/seed/news-tech-7/800/450",
    "https://picsum.photos/seed/news-tech-8/800/450",
    "https://picsum.photos/seed/news-tech-9/800/450",
  ],
  business: [
    "https://picsum.photos/seed/news-business-1/800/450",
    "https://picsum.photos/seed/news-business-2/800/450",
    "https://picsum.photos/seed/news-business-3/800/450",
    "https://picsum.photos/seed/news-business-4/800/450",
    "https://picsum.photos/seed/news-business-5/800/450",
    "https://picsum.photos/seed/news-business-6/800/450",
    "https://picsum.photos/seed/news-business-7/800/450",
    "https://picsum.photos/seed/news-business-8/800/450",
    "https://picsum.photos/seed/news-business-9/800/450",
  ],
  sports: [
    "https://picsum.photos/seed/news-sports-1/800/450",
    "https://picsum.photos/seed/news-sports-2/800/450",
    "https://picsum.photos/seed/news-sports-3/800/450",
    "https://picsum.photos/seed/news-sports-4/800/450",
    "https://picsum.photos/seed/news-sports-5/800/450",
    "https://picsum.photos/seed/news-sports-6/800/450",
    "https://picsum.photos/seed/news-sports-7/800/450",
    "https://picsum.photos/seed/news-sports-8/800/450",
    "https://picsum.photos/seed/news-sports-9/800/450",
  ],
  health: [
    "https://picsum.photos/seed/news-health-1/800/450",
    "https://picsum.photos/seed/news-health-2/800/450",
    "https://picsum.photos/seed/news-health-3/800/450",
    "https://picsum.photos/seed/news-health-4/800/450",
    "https://picsum.photos/seed/news-health-5/800/450",
    "https://picsum.photos/seed/news-health-6/800/450",
    "https://picsum.photos/seed/news-health-7/800/450",
    "https://picsum.photos/seed/news-health-8/800/450",
    "https://picsum.photos/seed/news-health-9/800/450",
  ],
  science: [
    "https://picsum.photos/seed/news-science-1/800/450",
    "https://picsum.photos/seed/news-science-2/800/450",
    "https://picsum.photos/seed/news-science-3/800/450",
    "https://picsum.photos/seed/news-science-4/800/450",
    "https://picsum.photos/seed/news-science-5/800/450",
    "https://picsum.photos/seed/news-science-6/800/450",
    "https://picsum.photos/seed/news-science-7/800/450",
    "https://picsum.photos/seed/news-science-8/800/450",
    "https://picsum.photos/seed/news-science-9/800/450",
  ],
  entertainment: [
    "https://picsum.photos/seed/news-entertainment-1/800/450",
    "https://picsum.photos/seed/news-entertainment-2/800/450",
    "https://picsum.photos/seed/news-entertainment-3/800/450",
    "https://picsum.photos/seed/news-entertainment-4/800/450",
    "https://picsum.photos/seed/news-entertainment-5/800/450",
    "https://picsum.photos/seed/news-entertainment-6/800/450",
    "https://picsum.photos/seed/news-entertainment-7/800/450",
    "https://picsum.photos/seed/news-entertainment-8/800/450",
    "https://picsum.photos/seed/news-entertainment-9/800/450",
  ],
};

const MOCK_NEWS_BY_CATEGORY = {
  general: [
    { id: "g1", title: "Breaking: Major Technology Company Announces Revolutionary AI Breakthrough", description: "A leading technology company has unveiled a new artificial intelligence system that promises to transform multiple industries.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "Tech Daily" }, category: "general" },
    { id: "g2", title: "Global Climate Summit Reaches Historic Agreement on Carbon Emissions", description: "World leaders have agreed on binding targets to reduce carbon emissions by 50% over the next decade.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "World News" }, category: "general" },
    { id: "g3", title: "Stock Markets Hit Record Highs Amid Economic Recovery Optimism", description: "Major stock indices reached all-time highs as investors show confidence in the global economic recovery.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "Financial Times" }, category: "general" },
    { id: "g4", title: "New Study Reveals Benefits of Mediterranean Diet for Heart Health", description: "A comprehensive study spanning 10 years confirms the Mediterranean diet significantly reduces cardiovascular disease risk.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "Health Journal" }, category: "general" },
    { id: "g5", title: "Space Agency Successfully Launches Mission to Explore Distant Asteroid", description: "The spacecraft will study the composition of a near-Earth asteroid to better understand the early solar system.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "Space Today" }, category: "general" },
    { id: "g6", title: "Renewable Energy Surges Past Fossil Fuels in Global Capacity", description: "Solar and wind installations hit record highs as costs continue to plummet worldwide.", url: "#", publishedAt: "2024-01-15T05:10:00Z", source: { name: "Energy Weekly" }, category: "general" },
    { id: "g7", title: "Major Cities Announce Car-Free Zones to Combat Air Pollution", description: "Urban planners redesign city centers prioritizing pedestrians, cyclists, and public transit.", url: "#", publishedAt: "2024-01-15T04:00:00Z", source: { name: "Urban Times" }, category: "general" },
    { id: "g8", title: "Global Education Initiative Launches Free Digital Learning Platform", description: "Partnership between governments and tech companies brings quality education to underserved regions.", url: "#", publishedAt: "2024-01-15T03:30:00Z", source: { name: "Education News" }, category: "general" },
    { id: "g9", title: "International Space Station Welcomes First Commercial Research Module", description: "Private companies begin conducting experiments in low Earth orbit alongside government agencies.", url: "#", publishedAt: "2024-01-15T02:15:00Z", source: { name: "Space Journal" }, category: "general" },
  ],
  technology: [
    { id: "t1", title: "AI Model Achieves Human-Level Reasoning in New Benchmark", description: "Researchers announce a breakthrough in large language model capabilities with implications for automation.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "AI Weekly" }, category: "technology" },
    { id: "t2", title: "Quantum Computer Solves Complex Optimization Problem in Minutes", description: "New quantum algorithm demonstrates practical advantage over classical computing for logistics.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "Quantum Today" }, category: "technology" },
    { id: "t3", title: "Major Chip Manufacturer Unveils 2nm Process Technology", description: "Next-generation semiconductor process promises significant performance and efficiency gains.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "Semiconductor News" }, category: "technology" },
    { id: "t4", title: "Open Source Framework Revolutionizes Edge Computing Deployment", description: "New toolkit simplifies deploying AI models on resource-constrained devices worldwide.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "DevOps Weekly" }, category: "technology" },
    { id: "t5", title: "Brain-Computer Interface Enables Thought-to-Text Communication", description: "Clinical trial shows paralyzed patients can communicate at near-normal speeds using neural implants.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "NeuroTech Journal" }, category: "technology" },
    { id: "t6", title: "Autonomous Driving System Receives Regulatory Approval in Major Markets", description: "Level 4 self-driving technology cleared for public roads in multiple countries.", url: "#", publishedAt: "2024-01-15T05:10:00Z", source: { name: "Auto Tech" }, category: "technology" },
    { id: "t7", title: "New Battery Chemistry Doubles Energy Density for Electric Vehicles", description: "Solid-state breakthrough could extend EV range to 600+ miles on a single charge.", url: "#", publishedAt: "2024-01-15T04:00:00Z", source: { name: "Battery Tech" }, category: "technology" },
    { id: "t8", title: "Decentralized Identity Standard Gains Adoption Across Tech Giants", description: "Users gain control over personal data with new open protocol for digital identity.", url: "#", publishedAt: "2024-01-15T03:30:00Z", source: { name: "Web Standards" }, category: "technology" },
    { id: "t9", title: "AI-Powered Drug Discovery Platform Identifies Promising Cancer Treatment", description: "Machine learning screens millions of compounds in weeks instead of years.", url: "#", publishedAt: "2024-01-15T02:15:00Z", source: { name: "BioTech News" }, category: "technology" },
  ],
  business: [
    { id: "b1", title: "Federal Reserve Signals Potential Rate Cuts in Coming Months", description: "Central bank officials indicate cooling inflation may allow for monetary policy easing.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "Market Watch" }, category: "business" },
    { id: "b2", title: "Merger Creates World's Largest Renewable Energy Company", description: "Two major clean energy firms combine in $50B deal to accelerate global transition.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "Energy Finance" }, category: "business" },
    { id: "b3", title: "Startup Valuations Rebound as Venture Capital Returns to Market", description: "Q1 funding data shows renewed investor confidence in early-stage technology companies.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "VC Insider" }, category: "business" },
    { id: "b4", title: "Global Supply Chain Resilience Improves After Pandemic Disruptions", description: "New logistics networks and inventory strategies reduce delivery times and costs.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "Logistics Today" }, category: "business" },
    { id: "b5", title: "Corporate Earnings Exceed Expectations Across Multiple Sectors", description: "Strong quarterly results drive market optimism despite macroeconomic headwinds.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "Earnings Report" }, category: "business" },
    { id: "b6", title: "Green Bond Issuance Hits Record High as Climate Finance Accelerates", description: "Investors pour capital into sustainability-linked financial instruments.", url: "#", publishedAt: "2024-01-15T05:10:00Z", source: { name: "Finance Weekly" }, category: "business" },
    { id: "b7", title: "Remote Work Policies Become Permanent for Majority of Fortune 500", description: "Hybrid models reshape commercial real estate and urban economies worldwide.", url: "#", publishedAt: "2024-01-15T04:00:00Z", source: { name: "Workplace Report" }, category: "business" },
    { id: "b8", title: "Emerging Markets Lead Global Economic Growth Projections for 2024", description: "India, Southeast Asia, and Africa outpace developed economies in GDP forecasts.", url: "#", publishedAt: "2024-01-15T03:30:00Z", source: { name: "Global Economics" }, category: "business" },
    { id: "b9", title: "Carbon Credit Markets Standardize with New International Framework", description: "Unified verification system brings transparency to voluntary carbon trading.", url: "#", publishedAt: "2024-01-15T02:15:00Z", source: { name: "Climate Finance" }, category: "business" },
  ],
  sports: [
    { id: "s1", title: "Championship Finals Set Record Viewership Numbers Globally", description: "Historic matchup draws unprecedented audience across streaming and broadcast platforms.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "Sports Network" }, category: "sports" },
    { id: "s2", title: "Olympic Committee Announces New Events for Upcoming Games", description: "Breaking, skateboarding, and sport climbing added to attract younger audiences.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "Olympic News" }, category: "sports" },
    { id: "s3", title: "Star Athlete Signs Record-Breaking Contract Extension", description: "Multi-year deal worth over $500M sets new benchmark for professional sports salaries.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "Athlete Central" }, category: "sports" },
    { id: "s4", title: "Women's League Secures Landmark Broadcasting Agreement", description: "Multi-platform deal ensures unprecedented coverage and revenue sharing for players.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "Women's Sports" }, category: "sports" },
    { id: "s5", title: "Technology Transforms Training with AI-Powered Analytics", description: "Teams adopt machine learning systems to optimize performance and prevent injuries.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "Sports Science" }, category: "sports" },
    { id: "s6", title: "New Stadium Design Sets Sustainability Standard for Future Venues", description: "Solar-powered, zero-waste arena generates more energy than it consumes.", url: "#", publishedAt: "2024-01-15T05:10:00Z", source: { name: "Venue News" }, category: "sports" },
    { id: "s7", title: "Esports Championship Prize Pool Surpasses Traditional Sports Events", description: "Competitive gaming continues mainstream ascent with record-breaking viewership.", url: "#", publishedAt: "2024-01-15T04:00:00Z", source: { name: "Esports Weekly" }, category: "sports" },
    { id: "s8", title: "Adaptive Sports Programs Expand Access for Athletes with Disabilities", description: "Innovative equipment and inclusive policies create new competitive opportunities.", url: "#", publishedAt: "2024-01-15T03:30:00Z", source: { name: "Adaptive Sports" }, category: "sports" },
    { id: "s9", title: "Sports Science Breakthrough Extends Peak Performance Window for Athletes", description: "Personalized recovery protocols add years to professional careers.", url: "#", publishedAt: "2024-01-15T02:15:00Z", source: { name: "Performance Lab" }, category: "sports" },
  ],
  health: [
    { id: "h1", title: "Gene Therapy Shows Promise for Previously Incurable Disease", description: "Clinical trial results demonstrate significant improvement in patient outcomes.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "Medical Breakthroughs" }, category: "health" },
    { id: "h2", title: "Mental Health Apps Receive FDA Approval as Digital Therapeutics", description: "Regulatory milestone opens insurance coverage for evidence-based smartphone treatments.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "Digital Health" }, category: "health" },
    { id: "h3", title: "New Vaccine Platform Enables Rapid Response to Emerging Variants", description: "Modular technology reduces development timeline from years to months for future threats.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "Vaccine Research" }, category: "health" },
    { id: "h4", title: "Personalized Nutrition Plans Based on Microbiome Analysis Launch", description: "At-home testing kits provide dietary recommendations tailored to individual gut health.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "Nutrition Science" }, category: "health" },
    { id: "h5", title: "Telemedicine Adoption Permanently Reshapes Healthcare Delivery", description: "Post-pandemic data shows sustained preference for virtual consultations across demographics.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "Health IT News" }, category: "health" },
    { id: "h6", title: "CRISPR Treatment Cures Genetic Blood Disorder in Clinical Trial", description: "First in vivo gene editing therapy shows durable remission for sickle cell disease.", url: "#", publishedAt: "2024-01-15T05:10:00Z", source: { name: "Gene Therapy" }, category: "health" },
    { id: "h7", title: "AI Diagnostic Tool Detects Cancer Years Before Symptoms Appear", description: "Machine learning analyzes blood biomarkers for early intervention opportunities.", url: "#", publishedAt: "2024-01-15T04:00:00Z", source: { name: "Oncology Today" }, category: "health" },
    { id: "h8", title: "Global Life Expectancy Rises as Child Mortality Reaches Historic Low", description: "Public health investments and medical advances drive demographic gains worldwide.", url: "#", publishedAt: "2024-01-15T03:30:00Z", source: { name: "WHO Report" }, category: "health" },
    { id: "h9", title: "Wearable Health Monitor Predicts Heart Attack Risk with 95% Accuracy", description: "Continuous biometric tracking enables preventive cardiology at scale.", url: "#", publishedAt: "2024-01-15T02:15:00Z", source: { name: "Cardiology News" }, category: "health" },
  ],
  science: [
    { id: "sc1", title: "James Webb Telescope Discovers Earth-Like Exoplanet Atmosphere", description: "Spectroscopic analysis reveals water vapor and potential biosignatures in habitable zone.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "Astronomy Today" }, category: "science" },
    { id: "sc2", title: "Fusion Reactor Achieves Sustained Net Energy Gain", description: "Historic milestone brings commercial fusion power closer to reality after decades of research.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "Physics World" }, category: "science" },
    { id: "sc3", title: "CRISPR Gene Editing Cures Genetic Disorder in Human Trials", description: "First in vivo treatment shows durable correction of disease-causing mutation.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "Genetics Journal" }, category: "science" },
    { id: "sc4", title: "Deep Ocean Exploration Reveals Hundreds of New Species", description: "Autonomous submersibles map uncharted ecosystems at extreme depths.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "Marine Biology" }, category: "science" },
    { id: "sc5", title: "Quantum Entanglement Demonstrated Over Record Distance", description: "Satellite-based experiment extends quantum communication range for secure networks.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "Quantum Physics" }, category: "science" },
    { id: "sc6", title: "Mars Rover Discovers Evidence of Ancient Microbial Life", description: "Sedimentary samples contain organic molecules consistent with past biology.", url: "#", publishedAt: "2024-01-15T05:10:00Z", source: { name: "Planetary Science" }, category: "science" },
    { id: "sc7", title: "Room-Temperature Superconductor Claimed in Replicable Experiment", description: "New material eliminates electrical resistance without extreme cooling.", url: "#", publishedAt: "2024-01-15T04:00:00Z", source: { name: "Condensed Matter" }, category: "science" },
    { id: "sc8", title: "Gravitational Wave Observatory Detects Black Hole Merger", description: "Spacetime ripples confirm Einstein's predictions with unprecedented precision.", url: "#", publishedAt: "2024-01-15T03:30:00Z", source: { name: "Astrophysics" }, category: "science" },
    { id: "sc9", title: "Synthetic Biology Creates Self-Replicating Artificial Cells", description: "Bottom-up approach to life blurs line between chemistry and biology.", url: "#", publishedAt: "2024-01-15T02:15:00Z", source: { name: "Synthetic Bio" }, category: "science" },
  ],
  entertainment: [
    { id: "e1", title: "Streaming Platform Announces Massive Investment in Original Content", description: "$20B budget greenlights hundreds of new series and films for global audiences.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "Entertainment Weekly" }, category: "entertainment" },
    { id: "e2", title: "Blockbuster Film Breaks Opening Weekend Box Office Records", description: "Highly anticipated sequel draws audiences back to theaters in record numbers.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "Box Office Mojo" }, category: "entertainment" },
    { id: "e3", title: "Music Industry Revenues Surpass Pre-Pandemic Levels", description: "Streaming growth and live event recovery drive historic financial performance.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "Music Business" }, category: "entertainment" },
    { id: "e4", title: "Award Season Controversy Sparks Industry-Wide Reform Movement", description: "Calls for transparency and diversity reshape nomination and voting processes.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "Hollywood Reporter" }, category: "entertainment" },
    { id: "e5", title: "Virtual Reality Concert Platform Launches with Major Artists", description: "Immersive experiences offer new revenue streams and global fan engagement.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "VR Entertainment" }, category: "entertainment" },
    { id: "e6", title: "Independent Film Studio Wins Major Awards with Micro-Budget Production", description: "Creative storytelling triumphs over spectacle in critically acclaimed drama.", url: "#", publishedAt: "2024-01-15T05:10:00Z", source: { name: "Indie Cinema" }, category: "entertainment" },
    { id: "e7", title: "Video Game Adaptation Becomes Highest-Rated Series of the Year", description: "Faithful translation of beloved franchise wins over critics and fans alike.", url: "#", publishedAt: "2024-01-15T04:00:00Z", source: { name: "Gaming Culture" }, category: "entertainment" },
    { id: "e8", title: "AI-Generated Art Wins Prestigious Photography Competition", description: "Debate erupts over creativity, authorship, and the future of visual arts.", url: "#", publishedAt: "2024-01-15T03:30:00Z", source: { name: "Art World" }, category: "entertainment" },
    { id: "e9", title: "Global Streaming Subscribers Surpass 2 Billion Milestone", description: "Digital entertainment becomes primary media consumption format worldwide.", url: "#", publishedAt: "2024-01-15T02:15:00Z", source: { name: "Media Analytics" }, category: "entertainment" },
  ],
};

function getMockNews(category = "general", page = 1, pageSize = 9) {
  const articles = MOCK_NEWS_BY_CATEGORY[category] || MOCK_NEWS_BY_CATEGORY.general;
  const images = CATEGORY_MOCK_IMAGES[category] || CATEGORY_MOCK_IMAGES.general;

  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const pageArticles = articles.slice(start, end).map((article, index) => ({
    ...article,
    urlToImage: images[index % images.length],
  }));

  return {
    articles: pageArticles,
    totalResults: Math.min(articles.length, MAX_TOTAL_RESULTS),
    page,
    pageSize,
    totalPages: Math.min(Math.ceil(Math.min(articles.length, MAX_TOTAL_RESULTS) / pageSize), 10),
    isMock: true,
  };
}

function getAllMockNews(category = "general") {
  const articles = MOCK_NEWS_BY_CATEGORY[category] || MOCK_NEWS_BY_CATEGORY.general;
  const images = CATEGORY_MOCK_IMAGES[category] || CATEGORY_MOCK_IMAGES.general;

  return {
    articles: articles.map((article, index) => ({
      ...article,
      urlToImage: images[index % images.length],
    })),
    totalResults: Math.min(articles.length, MAX_TOTAL_RESULTS),
    isMock: true,
  };
}

function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

/**
 * Fetch real live news from HackerNews Algolia API
 * Maps HN stories to our standard article format with Unsplash images
 */
async function fetchFromHackerNews(page = 1, pageSize = 9, category = "general") {
  try {
    // Use search_by_date for most recent stories
    // Algolia uses 0-based page index
    const endpoint = `${HN_API_BASE}/search_by_date`;
    const params = new URLSearchParams({
      tags: "story",
      page: (page - 1).toString(), // 0-based for Algolia
      hitsPerPage: pageSize.toString(),
    });

    const response = await fetch(`${endpoint}?${params}`, {
      next: { revalidate: 300 }, // Cache for 5 minutes
    });

    if (!response.ok) {
      throw new Error(`HackerNews API error: ${response.status}`);
    }

    const data = await response.json();
    const hits = data.hits || [];

    // Filter stories with titles and URLs
    const validHits = hits.filter(hit => hit.title && hit.url);

    const articles = validHits.map((hit, index) => {
      // Assign distinct Unsplash image based on article index
      const imageIndex = (index + (page - 1) * pageSize) % HACKERNEWS_UNSPLASH_IMAGES.length;

      // Strip HTML tags from description
      let description = hit.story_text
        ? hit.story_text.replace(/<[^>]*>/g, '').slice(0, 200) + (hit.story_text.length > 200 ? "..." : "")
        : "Hacker News story - click to read more";

      return {
        id: hit.objectID || hashCode(hit.url || hit.title),
        title: hit.title,
        description,
        url: hit.url,
        urlToImage: HACKERNEWS_UNSPLASH_IMAGES[imageIndex],
        publishedAt: hit.created_at,
        source: { name: "Hacker News" },
      };
    });

    // Cap totalResults to MAX_TOTAL_RESULTS for consistent pagination
    const cappedTotal = Math.min(data.nbHits || articles.length, MAX_TOTAL_RESULTS);

    return {
      articles,
      totalResults: cappedTotal,
      page,
      pageSize,
      totalPages: Math.min(Math.ceil(cappedTotal / pageSize), 10),
      isMock: false,
      source: "hackernews",
    };
  } catch (error) {
    console.warn("HackerNews API fetch failed:", error.message);
    return null;
  }
}

function getMockFallback(category, page, pageSize, all) {
  if (all) {
    return getAllMockNews(category);
  }
  return getMockNews(category, page, pageSize);
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  // Get category from query params
  const category = searchParams.get("category") || "general";
  const page = parseInt(searchParams.get("page") || "1", 10);
  const pageSize = parseInt(searchParams.get("pageSize") || DEFAULT_PAGE_SIZE.toString(), 10);
  const all = searchParams.get("all") === "true";

  // Get API key from server-side environment
  const apiKey = process.env.NEWS_API_KEY;

  // If no API key, try HackerNews first, then mock
  if (!apiKey) {
    console.warn("NEWS_API_KEY not configured, trying HackerNews fallback");
    const hnResult = await fetchFromHackerNews(page, pageSize, category);
    if (hnResult && hnResult.articles.length > 0) {
      return NextResponse.json(hnResult);
    }
    console.warn("HackerNews also failed, returning mock data");
    return NextResponse.json(getMockFallback(category, page, pageSize, all));
  }

  try {
    let endpoint = "top-headlines";
    let params = {
      apiKey,
      country: "us",
      language: "en",
    };

    if (!all) {
      params.page = page.toString();
      params.pageSize = pageSize.toString();
    } else {
      params.pageSize = "50"; // Increased for larger fetch
    }

    // NewsAPI.org: omit category param for general, otherwise use specific category
    if (category !== "general") {
      params.category = category;
    }

    const searchParamsString = new URLSearchParams(params).toString();
    const response = await fetch(`${NEWS_API_BASE}/${endpoint}?${searchParamsString}`, {
      // Cache for 5 minutes on Vercel edge
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      console.warn("NewsAPI error, trying HackerNews fallback:", error.message || `Status ${response.status}`);

      // Try HackerNews as fallback
      const hnResult = await fetchFromHackerNews(page, pageSize, category);
      if (hnResult && hnResult.articles.length > 0) {
        return NextResponse.json(hnResult);
      }

      return NextResponse.json(getMockFallback(category, page, pageSize, all));
    }

    const data = await response.json();

    // Filter out removed articles
    const articles = data.articles
      .filter(a => a.title && a.title !== "[Removed]")
      .map((article, index) => ({
        id: article.url ? hashCode(article.url) : index,
        title: article.title || "Untitled Article",
        description: (article.description || "No description available.").replace(/<[^>]*>/g, ''),
        url: article.url || "#",
        urlToImage: article.urlToImage,
        publishedAt: article.publishedAt || new Date().toISOString(),
        source: { name: article.source?.name || "Unknown Source" },
      }));

    // If no valid articles after filtering, try HackerNews then mock
    if (articles.length === 0) {
      console.warn("NewsAPI returned no valid articles, trying HackerNews fallback");
      const hnResult = await fetchFromHackerNews(page, pageSize, category);
      if (hnResult && hnResult.articles.length > 0) {
        return NextResponse.json(hnResult);
      }
      return NextResponse.json(getMockFallback(category, page, pageSize, all));
    }

    // Cap totalResults to MAX_TOTAL_RESULTS
    const cappedTotal = Math.min(data.totalResults || articles.length, MAX_TOTAL_RESULTS);

    return NextResponse.json({
      articles,
      totalResults: cappedTotal,
      page,
      pageSize,
      totalPages: !all ? Math.min(Math.ceil(cappedTotal / pageSize), 10) : undefined,
      isMock: false,
      source: "newsapi",
    });
  } catch (error) {
    console.warn("NewsAPI fetch failed, trying HackerNews fallback:", error.message);

    // Try HackerNews as fallback
    const hnResult = await fetchFromHackerNews(page, pageSize, category);
    if (hnResult && hnResult.articles.length > 0) {
      return NextResponse.json(hnResult);
    }

    return NextResponse.json(getMockFallback(category, page, pageSize, all));
  }
}