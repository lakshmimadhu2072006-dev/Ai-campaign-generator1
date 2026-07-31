export interface CampaignInput {
  business_name: string;
  product_name: string;
  business_description: string;
  industry: string;
  target_audience: string;
  location?: string;
  budget?: string;
  campaign_goal: string;
  marketing_platform: string; // 'Instagram' | 'Facebook' | 'LinkedIn' | 'X' | 'Google Ads' | 'Email' | 'Omnichannel'
  campaign_duration?: string;
  tone: string; // 'Professional' | 'Friendly' | 'Luxury' | 'Casual' | 'Funny' | 'Inspirational'
  additional_instructions?: string;
}

export interface ContentCalendarItem {
  day: number;
  title: string;
  platform: string;
  content_type: string;
  description: string;
  posting_time: string;
}

export interface MarketingPlanWeek {
  week: number;
  focus: string;
  key_activities: string[];
}

export interface BudgetAllocation {
  channel: string;
  percentage: number;
  estimated_spend: string;
}

export interface KPIEstimate {
  metric: string;
  target: string;
  timeframe: string;
}

export interface AIResponseJSON {
  campaign_name: string;
  summary: string;
  strategy: string;
  unique_selling_proposition: string;
  target_persona: {
    name: string;
    demographics: string;
    pain_points: string[];
    desires: string[];
  };
  social_posts: {
    instagram_caption: string;
    facebook_caption: string;
    linkedin_post: string;
    x_post: string;
    google_ad_copy: string;
  };
  email_campaign: {
    subject: string;
    body: string;
    cta: string;
  };
  call_to_action: string;
  seo: {
    seo_title: string;
    seo_description: string;
    keywords: string[];
    hashtags: string[];
  };
  landing_page: {
    headline: string;
    description: string;
  };
  visuals: {
    image_prompt: string;
    reel_ideas: string[];
    video_script: string;
  };
  content_calendar: ContentCalendarItem[];
  marketing_plan_30d: MarketingPlanWeek[];
  budget_plan: {
    allocation: BudgetAllocation[];
    strategy: string;
  };
  estimated_kpis: KPIEstimate[];
  recommended_posting_times: Record<string, string>;
}

export interface Campaign {
  id: string;
  user_id: string;
  business_name: string;
  product_name: string;
  industry: string;
  audience: string;
  platform: string;
  tone: string;
  budget?: string;
  duration?: string;
  campaign_goal: string;
  ai_response_json: AIResponseJSON;
  is_favorite: boolean;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  created_at?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}
