const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const CHANNEL_ID = import.meta.env.VITE_YOUTUBE_CHANNEL_ID;
const API_BASE_URL = 'https://www.googleapis.com/youtube/v3';

// Constants for quota optimization
const CACHE_DURATION = {
  SHORT: 15 * 60 * 1000,    // 15 minutes
  MEDIUM: 60 * 60 * 1000,   // 1 hour
  LONG: 6 * 60 * 60 * 1000, // 6 hours
  EXTENDED: 12 * 60 * 60 * 1000 // 12 hours for quota exceeded
};

const API_COSTS = {
  SEARCH: 100,
  VIDEOS: 1,
  CHANNELS: 1,
  PLAYLISTS: 1
};

// Reduced limits for API calls
const API_LIMITS = {
  MAX_SEARCH_RESULTS: 3,     // Réduit de 5 à 3
  MAX_PLAYLIST_RESULTS: 5,   // Réduit de 10 à 5
  MAX_RETRIES: 2,           // Réduit de 3 à 2
  QUOTA_WARNING: 8000       // Avertissement à 80% du quota
};

// Types
export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
}

export interface YouTubePlaylist {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  itemCount: number;
}

export interface ChannelDetails {
  title: string;
  description: string;
  publishedAt: string;
  statistics: {
    subscriberCount: string;
    videoCount: string;
    viewCount: string;
  };
}

// Optimized cache implementation
interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

class YouTubeCache {
  private static instance: YouTubeCache;
  private cache: Map<string, CacheEntry<any>> = new Map();
  private quotaUsage: number = 0;
  private lastQuotaReset: number = Date.now();
  private readonly DAILY_QUOTA = 10000;
  private quotaWarningEmitted: boolean = false;

  private constructor() {
    // Reset quota usage daily
    setInterval(() => {
      const now = Date.now();
      if (now - this.lastQuotaReset >= 24 * 60 * 60 * 1000) {
        this.quotaUsage = 0;
        this.lastQuotaReset = now;
        this.quotaWarningEmitted = false;
        console.log('Daily quota reset');
      }
    }, 60 * 60 * 1000); // Check every hour
  }

  static getInstance(): YouTubeCache {
    if (!YouTubeCache.instance) {
      YouTubeCache.instance = new YouTubeCache();
    }
    return YouTubeCache.instance;
  }

  async get<T>(
    key: string,
    fetcher: () => Promise<T>,
    ttl: number = CACHE_DURATION.MEDIUM,
    cost: number = 1
  ): Promise<T> {
    const cached = this.cache.get(key);
    const now = Date.now();

    // Vérifier le quota avant même de regarder le cache
    if (this.quotaUsage >= API_LIMITS.QUOTA_WARNING && !this.quotaWarningEmitted) {
      console.warn('Quota warning: 80% of daily quota used');
      this.quotaWarningEmitted = true;
    }

    // Utiliser le cache avec une durée prolongée si disponible
    if (cached) {
      const shouldExtendCache = this.quotaUsage + cost > API_LIMITS.QUOTA_WARNING;
      if (shouldExtendCache) {
        cached.expiresAt = now + CACHE_DURATION.EXTENDED;
        console.log(`Extended cache lifetime for ${key} due to high quota usage`);
      }

      if (now < cached.expiresAt) {
        console.log(`Cache hit for ${key}`);
        return cached.data;
      }
    }

    // Vérifier le quota avant de faire un appel API
    if (this.quotaUsage + cost > this.DAILY_QUOTA) {
      console.warn('Daily quota would be exceeded');
      if (cached) {
        console.log('Using expired cache data due to quota limits');
        return cached.data;
      }
      throw new Error('Quota exceeded and no cached data available');
    }

    console.log(`Cache miss for ${key}, fetching fresh data (Cost: ${cost}, Current quota: ${this.quotaUsage})`);
    const data = await fetcher();
    this.quotaUsage += cost;
    
    this.cache.set(key, {
      data,
      timestamp: now,
      expiresAt: now + ttl
    });

    return data;
  }

  getQuotaUsage(): number {
    return this.quotaUsage;
  }

  clear(): void {
    this.cache.clear();
  }
}

// Optimized error handling
class YouTubeAPIError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly endpoint?: string,
    public readonly quotaCost?: number
  ) {
    super(message);
    this.name = 'YouTubeAPIError';
  }
}

// Optimized fetch with smart retries
async function fetchWithRetry(
  url: string,
  options: RequestInit = {},
  retries = API_LIMITS.MAX_RETRIES,
  quotaCost: number = 1
): Promise<Response> {
  const cache = YouTubeCache.getInstance();
  let lastError: Error | null = null;

  for (let i = 0; i < retries; i++) {
    try {
      console.log(`Attempt ${i + 1}/${retries} for ${url}`);
      
      const response = await fetch(url, {
        ...options,
        headers: {
          'Accept': 'application/json',
          ...options.headers,
        },
      });

      if (response.ok) {
        return response;
      }

      const errorData = await response.json().catch(() => ({}));
      
      if (response.status === 403) {
        if (errorData.error?.reason === 'quotaExceeded') {
          throw new YouTubeAPIError(
            'Daily quota exceeded - Using cached data if available',
            response.status,
            url,
            quotaCost
          );
        }
        throw new YouTubeAPIError(
          'API Access Forbidden - Please check API key configuration',
          response.status,
          url
        );
      }

      throw new YouTubeAPIError(
        `API request failed: ${errorData.error?.message || response.statusText}`,
        response.status,
        url
      );
    } catch (error) {
      lastError = error as Error;
      if (error instanceof YouTubeAPIError && error.status === 403) {
        break; // Don't retry on auth errors
      }
      if (i === retries - 1) break;

      const delay = Math.min(1000 * Math.pow(2, i), 10000);
      console.log(`Error occurred, waiting ${delay}ms before retry:`, error);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError || new Error('Failed to fetch after all retries');
}

// Optimized API Functions
export async function getLatestVideos(maxResults: number = 1): Promise<YouTubeVideo[]> {
  const cache = YouTubeCache.getInstance();
  const actualMaxResults = Math.min(maxResults, API_LIMITS.MAX_SEARCH_RESULTS);
  const cacheKey = `videos_${CHANNEL_ID}_${actualMaxResults}`;

  return cache.get(
    cacheKey,
    async () => {
      if (!YOUTUBE_API_KEY || !CHANNEL_ID) {
        throw new Error('Missing YouTube API configuration');
      }

      // Optimize for quota by limiting results
      const params = new URLSearchParams({
        key: YOUTUBE_API_KEY,
        channelId: CHANNEL_ID,
        part: 'snippet',
        order: 'date',
        maxResults: actualMaxResults.toString(),
        type: 'video'
      });

      const response = await fetchWithRetry(
        `${API_BASE_URL}/search?${params}`,
        {},
        API_LIMITS.MAX_RETRIES,
        API_COSTS.SEARCH
      );
      const data = await response.json();

      if (!data.items?.length) {
        console.log('No videos found');
        return [];
      }

      return data.items.map((item: any) => ({
        id: item.id.videoId,
        title: item.snippet.title,
        description: item.snippet.description,
        thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.default?.url,
        publishedAt: item.snippet.publishedAt,
      }));
    },
    CACHE_DURATION.MEDIUM,
    API_COSTS.SEARCH
  );
}

export async function getChannelInfo(): Promise<{
  subscriberCount: string;
  videoCount: string;
  viewCount: string;
} | null> {
  const cache = YouTubeCache.getInstance();
  const cacheKey = `channel_info_${CHANNEL_ID}`;

  return cache.get(
    cacheKey,
    async () => {
      if (!YOUTUBE_API_KEY || !CHANNEL_ID) {
        throw new Error('Missing YouTube API configuration');
      }

      const params = new URLSearchParams({
        key: YOUTUBE_API_KEY,
        id: CHANNEL_ID,
        part: 'statistics'
      });

      const response = await fetchWithRetry(
        `${API_BASE_URL}/channels?${params}`,
        {},
        API_LIMITS.MAX_RETRIES,
        API_COSTS.CHANNELS
      );
      const data = await response.json();

      const statistics = data.items?.[0]?.statistics;
      if (!statistics) {
        console.log('No channel statistics found');
        return null;
      }

      return {
        subscriberCount: statistics.subscriberCount || '0',
        videoCount: statistics.videoCount || '0',
        viewCount: statistics.viewCount || '0',
      };
    },
    CACHE_DURATION.LONG, // Channel stats change less frequently
    API_COSTS.CHANNELS
  );
}

export async function getChannelDetails(): Promise<ChannelDetails | null> {
  const cache = YouTubeCache.getInstance();
  const cacheKey = `channel_details_${CHANNEL_ID}`;

  return cache.get(
    cacheKey,
    async () => {
      if (!YOUTUBE_API_KEY || !CHANNEL_ID) {
        throw new Error('Missing YouTube API configuration');
      }

      const params = new URLSearchParams({
        key: YOUTUBE_API_KEY,
        id: CHANNEL_ID,
        part: 'snippet,statistics'
      });

      const response = await fetchWithRetry(
        `${API_BASE_URL}/channels?${params}`,
        {},
        API_LIMITS.MAX_RETRIES,
        API_COSTS.CHANNELS
      );
      const data = await response.json();

      const channel = data.items?.[0];
      if (!channel) {
        console.log('No channel details found');
        return null;
      }

      return {
        title: channel.snippet.title,
        description: channel.snippet.description,
        publishedAt: channel.snippet.publishedAt,
        statistics: {
          subscriberCount: channel.statistics.subscriberCount || '0',
          videoCount: channel.statistics.videoCount || '0',
          viewCount: channel.statistics.viewCount || '0',
        }
      };
    },
    CACHE_DURATION.LONG,
    API_COSTS.CHANNELS
  );
}

export async function getPlaylists(maxResults: number = 10): Promise<YouTubePlaylist[]> {
  const cache = YouTubeCache.getInstance();
  const actualMaxResults = Math.min(maxResults, API_LIMITS.MAX_PLAYLIST_RESULTS);
  const cacheKey = `playlists_${CHANNEL_ID}_${actualMaxResults}`;

  return cache.get(
    cacheKey,
    async () => {
      if (!YOUTUBE_API_KEY || !CHANNEL_ID) {
        throw new Error('Missing YouTube API configuration');
      }

      const params = new URLSearchParams({
        key: YOUTUBE_API_KEY,
        channelId: CHANNEL_ID,
        part: 'snippet,contentDetails',
        maxResults: actualMaxResults.toString()
      });

      const response = await fetchWithRetry(
        `${API_BASE_URL}/playlists?${params}`,
        {},
        API_LIMITS.MAX_RETRIES,
        API_COSTS.PLAYLISTS
      );
      const data = await response.json();

      if (!data.items?.length) {
        console.log('No playlists found');
        return [];
      }

      return data.items.map((item: any) => ({
        id: item.id,
        title: item.snippet.title,
        description: item.snippet.description,
        thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.default?.url,
        itemCount: item.contentDetails.itemCount,
      }));
    },
    CACHE_DURATION.LONG,
    API_COSTS.PLAYLISTS
  );
}
