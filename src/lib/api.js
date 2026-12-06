/**
 * News API service for fetching headlines
 * Calls server-side /api/news route which proxies to NewsAPI.org
 */

const CATEGORIES = [
  {
    id: "general",
    label: "General",
    color: "gray",
    coverImage: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800&h=450&fit=crop",
  },
  {
    id: "technology",
    label: "Technology",
    color: "blue",
    coverImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=450&fit=crop",
  },
  {
    id: "business",
    label: "Business",
    color: "green",
    coverImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=450&fit=crop",
  },
  {
    id: "sports",
    label: "Sports",
    color: "orange",
    coverImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "health",
    label: "Health",
    color: "red",
    coverImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=450&fit=crop",
  },
  {
    id: "science",
    label: "Science",
    color: "purple",
    coverImage: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=450&fit=crop",
  },
  {
    id: "entertainment",
    label: "Entertainment",
    color: "pink",
    coverImage: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=450&fit=crop",
  },
];

const CATEGORY_MOCK_IMAGES = {
  general: [
    "https://picsum.photos/seed/news-general-1/800/450",
    "https://picsum.photos/seed/news-general-2/800/450",
    "https://picsum.photos/seed/news-general-3/800/450",
    "https://picsum.photos/seed/news-general-4/800/450",
    "https://picsum.photos/seed/news-general-5/800/450",
  ],
  technology: [
    "https://picsum.photos/seed/news-tech-1/800/450",
    "https://picsum.photos/seed/news-tech-2/800/450",
    "https://picsum.photos/seed/news-tech-3/800/450",
    "https://picsum.photos/seed/news-tech-4/800/450",
    "https://picsum.photos/seed/news-tech-5/800/450",
  ],
  business: [
    "https://picsum.photos/seed/news-business-1/800/450",
    "https://picsum.photos/seed/news-business-2/800/450",
    "https://picsum.photos/seed/news-business-3/800/450",
    "https://picsum.photos/seed/news-business-4/800/450",
    "https://picsum.photos/seed/news-business-5/800/450",
  ],
  sports: [
    "https://picsum.photos/seed/news-sports-1/800/450",
    "https://picsum.photos/seed/news-sports-2/800/450",
    "https://picsum.photos/seed/news-sports-3/800/450",
    "https://picsum.photos/seed/news-sports-4/800/450",
    "https://picsum.photos/seed/news-sports-5/800/450",
  ],
  health: [
    "https://picsum.photos/seed/news-health-1/800/450",
    "https://picsum.photos/seed/news-health-2/800/450",
    "https://picsum.photos/seed/news-health-3/800/450",
    "https://picsum.photos/seed/news-health-4/800/450",
    "https://picsum.photos/seed/news-health-5/800/450",
  ],
  science: [
    "https://picsum.photos/seed/news-science-1/800/450",
    "https://picsum.photos/seed/news-science-2/800/450",
    "https://picsum.photos/seed/news-science-3/800/450",
    "https://picsum.photos/seed/news-science-4/800/450",
    "https://picsum.photos/seed/news-science-5/800/450",
  ],
  entertainment: [
    "https://picsum.photos/seed/news-entertainment-1/800/450",
    "https://picsum.photos/seed/news-entertainment-2/800/450",
    "https://picsum.photos/seed/news-entertainment-3/800/450",
    "https://picsum.photos/seed/news-entertainment-4/800/450",
    "https://picsum.photos/seed/news-entertainment-5/800/450",
  ],
};

const MOCK_NEWS_BY_CATEGORY = {
  general: [
    { id: "g1", title: "Breaking: Major Technology Company Announces Revolutionary AI Breakthrough", description: "A leading technology company has unveiled a new artificial intelligence system that promises to transform multiple industries.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "Tech Daily" }, category: "general" },
    { id: "g2", title: "Global Climate Summit Reaches Historic Agreement on Carbon Emissions", description: "World leaders have agreed on binding targets to reduce carbon emissions by 50% over the next decade.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "World News" }, category: "general" },
    { id: "g3", title: "Stock Markets Hit Record Highs Amid Economic Recovery Optimism", description: "Major stock indices reached all-time highs as investors show confidence in the global economic recovery.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "Financial Times" }, category: "general" },
    { id: "g4", title: "New Study Reveals Benefits of Mediterranean Diet for Heart Health", description: "A comprehensive study spanning 10 years confirms the Mediterranean diet significantly reduces cardiovascular disease risk.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "Health Journal" }, category: "general" },
    { id: "g5", title: "Space Agency Successfully Launches Mission to Explore Distant Asteroid", description: "The spacecraft will study the composition of a near-Earth asteroid to better understand the early solar system.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "Space Today" }, category: "general" },
  ],
  technology: [
    { id: "t1", title: "AI Model Achieves Human-Level Reasoning in New Benchmark", description: "Researchers announce a breakthrough in large language model capabilities with implications for automation.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "AI Weekly" }, category: "technology" },
    { id: "t2", title: "Quantum Computer Solves Complex Optimization Problem in Minutes", description: "New quantum algorithm demonstrates practical advantage over classical computing for logistics.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "Quantum Today" }, category: "technology" },
    { id: "t3", title: "Major Chip Manufacturer Unveils 2nm Process Technology", description: "Next-generation semiconductor process promises significant performance and efficiency gains.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "Semiconductor News" }, category: "technology" },
    { id: "t4", title: "Open Source Framework Revolutionizes Edge Computing Deployment", description: "New toolkit simplifies deploying AI models on resource-constrained devices worldwide.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "DevOps Weekly" }, category: "technology" },
    { id: "t5", title: "Brain-Computer Interface Enables Thought-to-Text Communication", description: "Clinical trial shows paralyzed patients can communicate at near-normal speeds using neural implants.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "NeuroTech Journal" }, category: "technology" },
  ],
  business: [
    { id: "b1", title: "Federal Reserve Signals Potential Rate Cuts in Coming Months", description: "Central bank officials indicate cooling inflation may allow for monetary policy easing.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "Market Watch" }, category: "business" },
    { id: "b2", title: "Merger Creates World's Largest Renewable Energy Company", description: "Two major clean energy firms combine in $50B deal to accelerate global transition.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "Energy Finance" }, category: "business" },
    { id: "b3", title: "Startup Valuations Rebound as Venture Capital Returns to Market", description: "Q1 funding data shows renewed investor confidence in early-stage technology companies.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "VC Insider" }, category: "business" },
    { id: "b4", title: "Global Supply Chain Resilience Improves After Pandemic Disruptions", description: "New logistics networks and inventory strategies reduce delivery times and costs.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "Logistics Today" }, category: "business" },
    { id: "b5", title: "Corporate Earnings Exceed Expectations Across Multiple Sectors", description: "Strong quarterly results drive market optimism despite macroeconomic headwinds.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "Earnings Report" }, category: "business" },
  ],
  sports: [
    { id: "s1", title: "Championship Finals Set Record Viewership Numbers Globally", description: "Historic matchup draws unprecedented audience across streaming and broadcast platforms.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "Sports Network" }, category: "sports" },
    { id: "s2", title: "Olympic Committee Announces New Events for Upcoming Games", description: "Breaking, skateboarding, and sport climbing added to attract younger audiences.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "Olympic News" }, category: "sports" },
    { id: "s3", title: "Star Athlete Signs Record-Breaking Contract Extension", description: "Multi-year deal worth over $500M sets new benchmark for professional sports salaries.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "Athlete Central" }, category: "sports" },
    { id: "s4", title: "Women's League Secures Landmark Broadcasting Agreement", description: "Multi-platform deal ensures unprecedented coverage and revenue sharing for players.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "Women's Sports" }, category: "sports" },
    { id: "s5", title: "Technology Transforms Training with AI-Powered Analytics", description: "Teams adopt machine learning systems to optimize performance and prevent injuries.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "Sports Science" }, category: "sports" },
  ],
  health: [
    { id: "h1", title: "Gene Therapy Shows Promise for Previously Incurable Disease", description: "Clinical trial results demonstrate significant improvement in patient outcomes.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "Medical Breakthroughs" }, category: "health" },
    { id: "h2", title: "Mental Health Apps Receive FDA Approval as Digital Therapeutics", description: "Regulatory milestone opens insurance coverage for evidence-based smartphone treatments.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "Digital Health" }, category: "health" },
    { id: "h3", title: "New Vaccine Platform Enables Rapid Response to Emerging Variants", description: "Modular technology reduces development timeline from years to months for future threats.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "Vaccine Research" }, category: "health" },
    { id: "h4", title: "Personalized Nutrition Plans Based on Microbiome Analysis Launch", description: "At-home testing kits provide dietary recommendations tailored to individual gut health.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "Nutrition Science" }, category: "health" },
    { id: "h5", title: "Telemedicine Adoption Permanently Reshapes Healthcare Delivery", description: "Post-pandemic data shows sustained preference for virtual consultations across demographics.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "Health IT News" }, category: "health" },
  ],
  science: [
    { id: "sc1", title: "James Webb Telescope Discovers Earth-Like Exoplanet Atmosphere", description: "Spectroscopic analysis reveals water vapor and potential biosignatures in habitable zone.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "Astronomy Today" }, category: "science" },
    { id: "sc2", title: "Fusion Reactor Achieves Sustained Net Energy Gain", description: "Historic milestone brings commercial fusion power closer to reality after decades of research.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "Physics World" }, category: "science" },
    { id: "sc3", title: "CRISPR Gene Editing Cures Genetic Disorder in Human Trials", description: "First in vivo treatment shows durable correction of disease-causing mutation.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "Genetics Journal" }, category: "science" },
    { id: "sc4", title: "Deep Ocean Exploration Reveals Hundreds of New Species", description: "Autonomous submersibles map uncharted ecosystems at extreme depths.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "Marine Biology" }, category: "science" },
    { id: "sc5", title: "Quantum Entanglement Demonstrated Over Record Distance", description: "Satellite-based experiment extends quantum communication range for secure networks.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "Quantum Physics" }, category: "science" },
  ],
  entertainment: [
    { id: "e1", title: "Streaming Platform Announces Massive Investment in Original Content", description: "$20B budget greenlights hundreds of new series and films for global audiences.", url: "#", publishedAt: "2024-01-15T10:30:00Z", source: { name: "Entertainment Weekly" }, category: "entertainment" },
    { id: "e2", title: "Blockbuster Film Breaks Opening Weekend Box Office Records", description: "Highly anticipated sequel draws audiences back to theaters in record numbers.", url: "#", publishedAt: "2024-01-15T09:15:00Z", source: { name: "Box Office Mojo" }, category: "entertainment" },
    { id: "e3", title: "Music Industry Revenues Surpass Pre-Pandemic Levels", description: "Streaming growth and live event recovery drive historic financial performance.", url: "#", publishedAt: "2024-01-15T08:45:00Z", source: { name: "Music Business" }, category: "entertainment" },
    { id: "e4", title: "Award Season Controversy Sparks Industry-Wide Reform Movement", description: "Calls for transparency and diversity reshape nomination and voting processes.", url: "#", publishedAt: "2024-01-15T07:30:00Z", source: { name: "Hollywood Reporter" }, category: "entertainment" },
    { id: "e5", title: "Virtual Reality Concert Platform Launches with Major Artists", description: "Immersive experiences offer new revenue streams and global fan engagement.", url: "#", publishedAt: "2024-01-15T06:20:00Z", source: { name: "VR Entertainment" }, category: "entertainment" },
  ],
};

function getMockNews(category = "general", page = 1, pageSize = 5) {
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
    totalResults: articles.length,
    page,
    pageSize,
    totalPages: Math.ceil(articles.length / pageSize),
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
    totalResults: articles.length,
    isMock: true,
  };
}

const DEFAULT_PAGE_SIZE = 5;
const API_ROUTE = "/api/news";

async function fetchFromApiRoute(params = {}) {
  const searchParams = new URLSearchParams(params);
  const response = await fetch(`${API_ROUTE}?${searchParams}`, {
    // Don't cache on client - let server handle caching
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `API error: ${response.status}`);
  }

  return response.json();
}

export async function fetchNews(page = 1, pageSize = DEFAULT_PAGE_SIZE, category = "general") {
  // Simulate network delay for better UX
  await new Promise(resolve => setTimeout(resolve, 300));

  try {
    const data = await fetchFromApiRoute({
      category,
      page: page.toString(),
      pageSize: pageSize.toString(),
    });

    // If API returns no valid articles, fall back to mock data
    if (!data.articles || data.articles.length === 0) {
      console.warn("API returned no valid articles, falling back to mock data");
      return getMockNews(category, page, pageSize);
    }

    return {
      articles: data.articles,
      totalResults: data.totalResults || data.articles.length,
      page: data.page,
      pageSize: data.pageSize,
      totalPages: data.totalPages,
      isMock: data.isMock || false,
    };
  } catch (error) {
    console.warn("API fetch failed, falling back to mock data:", error.message);
    return getMockNews(category, page, pageSize);
  }
}

export async function fetchAllNews(category = "general") {
  await new Promise(resolve => setTimeout(resolve, 300));

  try {
    const data = await fetchFromApiRoute({
      category,
      all: "true",
    });

    if (!data.articles || data.articles.length === 0) {
      console.warn("API returned no valid articles, falling back to mock data");
      return getAllMockNews(category);
    }

    return {
      articles: data.articles,
      totalResults: data.totalResults || data.articles.length,
      isMock: data.isMock || false,
    };
  } catch (error) {
    console.warn("API fetch failed, falling back to mock data:", error.message);
    return getAllMockNews(category);
  }
}

export { CATEGORIES };