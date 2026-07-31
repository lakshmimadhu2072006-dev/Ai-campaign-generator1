import axios from 'axios';
import { CampaignInput, Campaign, AIResponseJSON } from '../types/campaign';

const API_BASE = '/api';

export const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to add JWT token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API Calls
export const authApi = {
  login: (email: string, password: str) => apiClient.post('/auth/login', { email, password }),
  register: (name: str, email: str, password: str) => apiClient.post('/auth/register', { name, email, password }),
  getMe: () => apiClient.get('/auth/me'),
  updateProfile: (data: { name?: str; email?: str }) => apiClient.put('/auth/profile', data),
  changePassword: (old_password: str, new_password: str) => apiClient.put('/auth/change-password', { old_password, new_password }),
  deleteAccount: () => apiClient.delete('/auth/account')
};

type str = string;

// Client fallback generator for offline / standalone client mode
export const generateClientFallbackCampaign = (input: CampaignInput): Campaign => {
  const id = 'camp-' + Math.random().toString(36).substr(2, 9);
  const now = new Date().toISOString();
  
  const bName = input.business_name || 'Innovate AI';
  const pName = input.product_name || 'AI Marketing Campaign Generator';

  const ind = input.industry || 'Digital Marketing';
  const aud = input.target_audience || 'Marketing teams & Founders';
  const platform = input.marketing_platform || 'Omnichannel';
  const goal = input.campaign_goal || 'Lead Generation';
  const tone = input.tone || 'Professional';
  
  const tagSlug = pName.replace(/[^a-zA-Z0-9]/g, '');
  const bizSlug = bName.replace(/[^a-zA-Z0-9]/g, '');

  const aiJson: AIResponseJSON = {
    campaign_name: `Growth Surge: ${pName} Launch`,
    summary: `A high-impact, ${tone.toLowerCase()} marketing strategy for ${bName}. Designed to position ${pName} as the premier choice in ${ind} for ${aud}, targeting ${goal.toLowerCase()} across ${platform}.`,
    strategy: `Drive awareness through benefit-led visual messaging, build authority with educational case studies, and convert interest using direct, risk-free introductory offers tailored for ${aud}.`,
    unique_selling_proposition: `The only all-in-one ${ind} solution that helps ${aud} achieve ${goal.toLowerCase()} with zero hassle.`,
    target_persona: {
      name: `Strategic Buyer in ${ind}`,
      demographics: `Ambitious professionals & teams in ${input.location || 'Global markets'}, focused on scaling efficiency.`,
      pain_points: [
        `High cost and time spent on manual ${ind} processes.`,
        `Inconsistent leads and difficulty measuring marketing ROI.`,
        `Overwhelmed by complex tools with steep learning curves.`
      ],
      desires: [
        `Automated, high-performing tools that deliver fast results.`,
        `Clear ROI with minimal setup friction.`,
        `Dedicated support and reliable ${bName} ecosystem.`
      ]
    },
    social_posts: {
      instagram_caption: `🚀 Big news from ${bName}! Say hello to ${pName} — engineered specifically for ${aud}. 💡\n\nStop letting outdated methods slow down your growth in ${ind}. With ${pName}, you get instant results, maximum efficiency, and peace of mind.\n\n✨ Ready to level up? Tap the link in bio to explore!\n\n#${tagSlug} #${bizSlug} #${ind.replace(/\s+/g, '')} #MarketingGrowth #SaaS`,
      facebook_caption: `Looking for a better way to tackle ${ind}? ${bName} is thrilled to introduce ${pName}! 📈\n\nBuilt from the ground up for ${aud}, ${pName} delivers the tools you need to hit your goal of ${goal}.\n\n👉 Click below to join hundreds of happy users and claim your special introductory offer!`,
      linkedin_post: `Efficiency meets innovation in ${ind}.\n\nWe are proud to launch ${pName} by ${bName}.\n\nDesigned specifically for ${aud}, this solution focuses on:\n✅ Streamlining daily operations\n✅ Maximizing campaign ROI\n✅ Delivering predictable results\n\nLearn how ${bName} is transforming ${ind}: [Insert Link]`,
      x_post: `🚀 Meet ${pName} by ${bName}! Built to help ${aud} excel in ${ind}.\n\nAchieve ${goal} faster than ever 👇\nhttps://${bizSlug.toLowerCase()}.com`,
      google_ad_copy: `Headline: Try ${pName} Today | #1 Solution for ${ind}\nDescription: Transform your performance with ${bName}. Built for ${aud}. Start your trial now!`
    },
    email_campaign: {
      subject: `Introducing ${pName}: The key to ${goal.toLowerCase()}`,
      body: `Hi {{First_Name}},\n\nIf you're looking for a simpler, faster way to achieve your goals in ${ind}, we've built something special for you.\n\nToday, ${bName} officially releases ${pName}!\n\nHere is why ${aud} choose ${pName}:\n• Immediate setup with zero technical friction.\n• Proven strategies that drive ${goal}.\n• 24/7 dedicated customer success.\n\nReady to get started?\n\nWarmly,\nThe ${bName} Team`,
      cta: `Get Started with ${pName}`
    },
    call_to_action: `Claim Your Access to ${pName} by ${bName}`,
    seo: {
      seo_title: `${pName} | Premier ${ind} Solution by ${bName}`,
      seo_description: `Supercharge your growth with ${pName} from ${bName}. Designed for ${aud} to drive ${goal}. Start today!`,
      keywords: [pName, bName, `${ind} software`, `${ind} growth`, goal],
      hashtags: [`#${tagSlug}`, `#${bizSlug}`, `#${ind.replace(/\s+/g, '')}`, '#GrowthMarketing']
    },
    landing_page: {
      headline: `The Smarter Way for ${aud} to Master ${ind}`,
      description: `Unlock unprecedented growth with ${pName}. Proven tools built by ${bName} to turn your strategy into measurable results.`
    },
    visuals: {
      image_prompt: `High quality sleek SaaS dashboard hero shot showing ${pName} by ${bName}, modern dark glassmorphism interface, glowing indigo & cyan accents, 8k resolution studio product render.`,
      reel_ideas: [
        `3 Game-changing hacks for ${ind} using ${pName}.`,
        `Day in the life of a marketer using ${bName}.`,
        `Watch how fast you can set up ${pName} in under 60 seconds.`
      ],
      video_script: `[Visual: Dynamic text showing pain point in ${ind}]\n[Voiceover: 'Struggling with slow results?']\n[Visual: Smooth transition to ${pName} in action]\n[Voiceover: 'Meet ${pName} by ${bName}. The ultimate platform for ${aud}.']\n[Visual: CTA screen]\n[Voiceover: 'Click below to start today!']`
    },
    content_calendar: [
      { day: 1, title: 'Grand Announcement & Teaser', platform: 'Instagram', content_type: 'Carousel', description: 'Product overview & top features', posting_time: '09:00 AM' },
      { day: 2, title: 'Industry Deep Dive', platform: 'LinkedIn', content_type: 'Article', description: 'Addressing key pain points in ' + ind, posting_time: '11:00 AM' },
      { day: 3, title: 'Feature Spotlight Thread', platform: 'X', content_type: 'Thread', description: 'Breakdown of unique selling proposition', posting_time: '01:00 PM' },
      { day: 4, title: 'VIP Email Blast', platform: 'Email', content_type: 'Newsletter', description: 'Direct campaign release to subscriber list', posting_time: '10:00 AM' },
      { day: 5, title: 'Customer Case Study', platform: 'Facebook', content_type: 'Video', description: 'Highlighting early customer success', posting_time: '03:00 PM' },
      { day: 6, title: 'Short-Form Reel', platform: 'Instagram', content_type: 'Reel', description: 'Fast-paced feature demo', posting_time: '06:00 PM' },
      { day: 7, title: 'Direct Offer & CTA Push', platform: 'Google Ads', content_type: 'Search Ad', description: 'Driving search traffic to landing page', posting_time: 'All Day' }
    ],
    marketing_plan_30d: [
      { week: 1, focus: 'Launch & Hype', key_activities: ['Publish announcement assets', 'Launch social retargeting ads', 'Send VIP email'] },
      { week: 2, focus: 'Education & Content', key_activities: ['Publish 3 video Reels', 'Host live product demo', 'Publish SEO articles'] },
      { week: 3, focus: 'High-Intent Push', key_activities: ['Activate Google Search ads', 'Distribute customer testimonials', 'Offer launch discount'] },
      { week: 4, focus: 'Optimization & Retargeting', key_activities: ['Review CTR and conversion data', 'Refine ad creatives', 'Automate lead follow-up'] }
    ],
    budget_plan: {
      allocation: [
        { channel: 'Paid Social Ads', percentage: 45, estimated_spend: '$450' },
        { channel: 'Google Search Ads', percentage: 30, estimated_spend: '$300' },
        { channel: 'Creative Assets', percentage: 15, estimated_spend: '$150' },
        { channel: 'Email Software', percentage: 10, estimated_spend: '$100' }
      ],
      strategy: 'Direct 75% of budget into direct-response paid channels targeting high-intent keywords.'
    },
    estimated_kpis: [
      { metric: 'Reach & Impressions', target: '75,000+', timeframe: '30 Days' },
      { metric: 'Click-Through Rate (CTR)', target: '3.4%', timeframe: '30 Days' },
      { metric: 'Qualified Leads', target: '200+', timeframe: '30 Days' },
      { metric: 'Estimated ROAS', target: '3.5x', timeframe: '30 Days' }
    ],
    recommended_posting_times: {
      Instagram: '09:00 AM & 07:00 PM',
      LinkedIn: '08:00 AM & 12:00 PM',
      Facebook: '01:00 PM & 04:00 PM',
      X: '10:00 AM & 03:00 PM',
      Email: 'Tuesday & Thursday 10:00 AM'
    }
  };

  return {
    id,
    user_id: 'demo-user-123',
    business_name: bName,
    product_name: pName,
    industry: ind,
    audience: aud,
    platform,
    tone,
    budget: input.budget || '$1,000 - $5,000',
    duration: input.campaign_duration || '30 Days',
    campaign_goal: goal,
    ai_response_json: aiJson,
    is_favorite: false,
    created_at: now,
    updated_at: now
  };
};

// Campaign API Calls with graceful client fallback
export const campaignApi = {
  generate: async (input: CampaignInput): Promise<Campaign> => {
    try {
      const res = await apiClient.post('/campaign/generate', input);
      return res.data;
    } catch (err) {
      console.warn('Backend API unavailable. Using intelligent client campaign engine.', err);
      // Save client generated campaign to localStorage
      const campaign = generateClientFallbackCampaign(input);
      const saved = JSON.parse(localStorage.getItem('local_campaigns') || '[]');
      localStorage.setItem('local_campaigns', JSON.stringify([campaign, ...saved]));
      return campaign;
    }
  },

  getAll: async (params?: { q?: str; platform?: str; goal?: str; favorites_only?: boolean }): Promise<Campaign[]> => {
    try {
      const res = await apiClient.get('/campaigns', { params });
      return res.data;
    } catch (err) {
      console.warn('Backend API unavailable. Returning local campaigns.', err);
      let local: Campaign[] = JSON.parse(localStorage.getItem('local_campaigns') || '[]');
      
      if (params?.favorites_only) {
        local = local.filter(c => c.is_favorite);
      }
      if (params?.platform && params.platform !== 'All') {
        local = local.filter(c => c.platform === params.platform);
      }
      if (params?.q) {
        const query = params.q.toLowerCase();
        local = local.filter(c =>
          c.business_name.toLowerCase().includes(query) ||
          c.product_name.toLowerCase().includes(query) ||
          c.industry.toLowerCase().includes(query) ||
          c.campaign_goal.toLowerCase().includes(query)
        );
      }
      return local;
    }
  },

  getById: async (id: str): Promise<Campaign> => {
    try {
      const res = await apiClient.get(`/campaign/${id}`);
      return res.data;
    } catch (err) {
      const local: Campaign[] = JSON.parse(localStorage.getItem('local_campaigns') || '[]');
      const found = local.find(c => c.id === id);
      if (found) return found;
      throw new Error('Campaign not found');
    }
  },

  toggleFavorite: async (campaignId: str): Promise<{ id: str; is_favorite: boolean }> => {
    try {
      const res = await apiClient.post('/campaign/favorite', { campaign_id: campaignId });
      return res.data;
    } catch (err) {
      const local: Campaign[] = JSON.parse(localStorage.getItem('local_campaigns') || '[]');
      let updatedFav = false;
      const updated = local.map(c => {
        if (c.id === campaignId) {
          updatedFav = !c.is_favorite;
          return { ...c, is_favorite: updatedFav };
        }
        return c;
      });
      localStorage.setItem('local_campaigns', JSON.stringify(updated));
      return { id: campaignId, is_favorite: updatedFav };
    }
  },

  delete: async (id: str): Promise<void> => {
    try {
      await apiClient.delete(`/campaign/${id}`);
    } catch (err) {
      const local: Campaign[] = JSON.parse(localStorage.getItem('local_campaigns') || '[]');
      const filtered = local.filter(c => c.id !== id);
      localStorage.setItem('local_campaigns', JSON.stringify(filtered));
    }
  }
};
