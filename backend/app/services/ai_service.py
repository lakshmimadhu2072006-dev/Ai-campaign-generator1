import json
import logging
import re
from typing import Dict, Any, Optional

logger = logging.getLogger(__name__)

def generate_ai_campaign(
    business_name: str,
    product_name: str,
    business_description: str,
    industry: str,
    target_audience: str,
    location: Optional[str] = "Global",
    budget: Optional[str] = "$1,000 - $5,000",
    campaign_goal: str = "Brand Awareness & Lead Generation",
    marketing_platform: str = "Omnichannel",
    campaign_duration: Optional[str] = "30 Days",
    tone: str = "Professional",
    additional_instructions: Optional[str] = "",
    api_key: Optional[str] = None
) -> Dict[str, Any]:
    """
    Generates a full structured marketing campaign using OpenAI if API key is provided,
    otherwise uses an intelligent context-aware campaign synthesis engine.
    """
    
    # Try OpenAI if API key is available
    if api_key and api_key.strip():
        try:
            # pyrefly: ignore [missing-import]
            import openai
            client = openai.OpenAI(api_key=api_key.strip())
            
            prompt = f"""
            You are a World-Class Chief Marketing Officer (CMO). Generate a complete, high-converting end-to-end marketing campaign based on the following input:
            
            - Business Name: {business_name}
            - Product Name: {product_name}
            - Business Description: {business_description}
            - Industry: {industry}
            - Target Audience: {target_audience}
            - Location: {location}
            - Budget: {budget}
            - Campaign Goal: {campaign_goal}
            - Marketing Platform: {marketing_platform}
            - Campaign Duration: {campaign_duration}
            - Tone: {tone}
            - Additional Notes: {additional_instructions}
            
            Return ONLY a valid JSON object matching the exact JSON schema below. Do not wrap in markdown codeblocks if possible, or return raw JSON.
            
            JSON Schema required:
            {{
              "campaign_name": "Catchy Campaign Title",
              "summary": "Executive summary of campaign",
              "strategy": "Detailed strategy explanation",
              "unique_selling_proposition": "Core USP statement",
              "target_persona": {{
                "name": "Persona Name",
                "demographics": "Demographics description",
                "pain_points": ["Pain point 1", "Pain point 2", "Pain point 3"],
                "desires": ["Desire 1", "Desire 2", "Desire 3"]
              }},
              "social_posts": {{
                "instagram_caption": "Instagram copy with emojis & hashtags",
                "facebook_caption": "Engaging Facebook post",
                "linkedin_post": "Professional LinkedIn thought leadership post",
                "x_post": "Impactful short X/Twitter post under 280 chars",
                "google_ad_copy": "Headline 1 | Headline 2 - High converting Google Ad text"
              }},
              "email_campaign": {{
                "subject": "Compelling email subject line",
                "body": "Full email copy with personalized greeting and structure",
                "cta": "Primary CTA button text"
              }},
              "call_to_action": "Universal CTA statement",
              "seo": {{
                "seo_title": "SEO Optimized Title Tag (<60 chars)",
                "seo_description": "Meta description (<160 chars)",
                "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"],
                "hashtags": ["#Tag1", "#Tag2", "#Tag3", "#Tag4", "#Tag5"]
              }},
              "landing_page": {{
                "headline": "High impact landing page headline",
                "description": "Subheadline and lead paragraph copy"
              }},
              "visuals": {{
                "image_prompt": "Detailed AI image prompt for Midjourney / DALL-E",
                "reel_ideas": ["Reel Idea 1", "Reel Idea 2", "Reel Idea 3"],
                "video_script": "Short 30-sec promo video script with [Visual] and [Audio] cues"
              }},
              "content_calendar": [
                {{ "day": 1, "title": "Day 1 Post", "platform": "Instagram", "content_type": "Carousels", "description": "Post brief", "posting_time": "09:00 AM" }},
                {{ "day": 2, "title": "Day 2 Post", "platform": "LinkedIn", "content_type": "Article", "description": "Post brief", "posting_time": "11:00 AM" }},
                {{ "day": 3, "title": "Day 3 Post", "platform": "X", "content_type": "Thread", "description": "Post brief", "posting_time": "02:00 PM" }},
                {{ "day": 4, "title": "Day 4 Post", "platform": "Email", "content_type": "Newsletter", "description": "Post brief", "posting_time": "10:00 AM" }},
                {{ "day": 5, "title": "Day 5 Post", "platform": "Facebook", "content_type": "Video", "description": "Post brief", "posting_time": "04:00 PM" }},
                {{ "day": 6, "title": "Day 6 Post", "platform": "Instagram", "content_type": "Reel", "description": "Post brief", "posting_time": "06:00 PM" }},
                {{ "day": 7, "title": "Day 7 Post", "platform": "Google Ads", "content_type": "Search Ad", "description": "Post brief", "posting_time": "All Day" }}
              ],
              "marketing_plan_30d": [
                {{ "week": 1, "focus": "Awareness & Launch", "key_activities": ["Activity 1", "Activity 2"] }},
                {{ "week": 2, "focus": "Engagement & Nurture", "key_activities": ["Activity 1", "Activity 2"] }},
                {{ "week": 3, "focus": "Conversion & Offers", "key_activities": ["Activity 1", "Activity 2"] }},
                {{ "week": 4, "focus": "Retention & Analysis", "key_activities": ["Activity 1", "Activity 2"] }}
              ],
              "budget_plan": {{
                "allocation": [
                  {{ "channel": "Paid Social Ads", "percentage": 45, "estimated_spend": "$450" }},
                  {{ "channel": "Search Ads (Google)", "percentage": 30, "estimated_spend": "$300" }},
                  {{ "channel": "Content & Creative Assets", "percentage": 15, "estimated_spend": "$150" }},
                  {{ "channel": "Email & Automation Tools", "percentage": 10, "estimated_spend": "$100" }}
                ],
                "strategy": "Budget optimization advice"
              }},
              "estimated_kpis": [
                {{ "metric": "Impressions / Reach", "target": "100,000+", "timeframe": "30 Days" }},
                {{ "metric": "Click-Through Rate (CTR)", "target": "3.5%", "timeframe": "30 Days" }},
                {{ "metric": "Qualified Leads", "target": "250+", "timeframe": "30 Days" }},
                {{ "metric": "Return on Ad Spend (ROAS)", "target": "3.2x", "timeframe": "30 Days" }}
              ],
              "recommended_posting_times": {{
                "Instagram": "09:00 AM & 07:00 PM",
                "LinkedIn": "08:00 AM & 12:00 PM",
                "Facebook": "01:00 PM & 04:00 PM",
                "X": "10:00 AM & 03:00 PM",
                "Email": "Tuesday & Thursday 10:00 AM"
              }}
            }}
            """
            
            response = client.chat.completions.create(
                model="gpt-3.5-turbo-0125",
                messages=[
                    {"role": "system", "content": "You are an expert marketing strategist assistant. You always output valid, parseable JSON."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7,
                response_format={"type": "json_object"}
            )
            content = response.choices[0].message.content
            return json.loads(content)
        except Exception as e:
            logger.warning(f"OpenAI generation failed: {e}. Falling back to context synthesis engine.")

    # Context Synthesis Engine (Realistic & Tailored Campaign Generation)
    return generate_contextual_fallback_campaign(
        business_name=business_name,
        product_name=product_name,
        business_description=business_description,
        industry=industry,
        target_audience=target_audience,
        location=location,
        budget=budget,
        campaign_goal=campaign_goal,
        marketing_platform=marketing_platform,
        campaign_duration=campaign_duration,
        tone=tone,
        additional_instructions=additional_instructions
    )

def generate_contextual_fallback_campaign(
    business_name: str,
    product_name: str,
    business_description: str,
    industry: str,
    target_audience: str,
    location: Optional[str] = "Global",
    budget: Optional[str] = "$1,000 - $5,000",
    campaign_goal: str = "Brand Awareness & Lead Generation",
    marketing_platform: str = "Omnichannel",
    campaign_duration: Optional[str] = "30 Days",
    tone: str = "Professional",
    additional_instructions: Optional[str] = ""
) -> Dict[str, Any]:
    
    clean_b_name = business_name.strip()
    clean_p_name = product_name.strip()
    clean_ind = industry.strip()
    
    tag_slug = re.sub(r'[^a-zA-Z0-0]', '', clean_p_name) or "Product"
    biz_slug = re.sub(r'[^a-zA-Z0-0]', '', clean_b_name) or "Brand"
    
    tone_modifier = {
        "Professional": "authoritative, polished, and data-driven",
        "Friendly": "warm, approachable, and encouraging",
        "Luxury": "sophisticated, exclusive, and refined",
        "Casual": "relaxed, relatable, and straightforward",
        "Funny": "witty, entertaining, and bold",
        "Inspirational": "empowering, motivational, and visionary"
    }.get(tone, "compelling and resonant")

    return {
        "campaign_name": f"Operation Growth: {clean_p_name} Launch",
        "summary": f"A comprehensive {tone_modifier} multi-channel marketing initiative designed for {clean_b_name}. This campaign leverages strategic messaging around '{clean_p_name}' to address key customer pain points in the {clean_ind} sector, driving high-intent conversions and brand loyalty across {location}.",
        "strategy": f"Deploy a phased customer journey starting with hook-driven awareness content, advancing to trust-building educational posts, and culminating in high-converting direct offers targeted at {target_audience}. Optimized specifically for {marketing_platform} over a {campaign_duration} horizon.",
        "unique_selling_proposition": f"Empowering {target_audience} with {clean_p_name}: The only solution in {clean_ind} that delivers unparalleled value, efficiency, and proven results.",
        "target_persona": {
            "name": f"Decision Maker in {clean_ind}",
            "demographics": f"Targeting proactive buyers in {location} within the {clean_ind} domain looking to achieve: {campaign_goal}.",
            "pain_points": [
                f"Inefficient current tools and lack of dedicated solutions for {clean_ind}.",
                "High overhead costs and wasted time searching for quality options.",
                "Uncertainty regarding quality, support, and long-term return on investment."
            ],
            "desires": [
                f"Seamless integration of {clean_p_name} into daily workflow.",
                "Measurable improvements in performance, speed, and peace of mind.",
                f"A trusted brand partner ({clean_b_name}) with top-tier customer support."
            ]
        },
        "social_posts": {
            "instagram_caption": f"✨ Transform the way you approach {clean_ind}! Meet {clean_p_name} by {clean_b_name}. 🚀\n\nBuilt specifically for {target_audience}, we are taking efficiency to the next level. Say goodbye to outdated methods and hello to friction-free success.\n\n👉 Tap the link in our bio to claim your exclusive offer today!\n\n#{tag_slug} #{biz_slug} #{re.sub(r'[^a-zA-Z]', '', clean_ind)} #GrowthMindset #Innovation",
            "facebook_caption": f"Are you ready to unlock new levels of performance with {clean_p_name}? 💡\n\nAt {clean_b_name}, we know how challenging it can be to navigate {clean_ind}. That's why we created a tailored solution focused on achieving {campaign_goal}.\n\nJoin hundreds of satisfied customers across {location}. Click below to learn more and get started!",
            "linkedin_post": f"In today's fast-evolving {clean_ind} landscape, staying ahead requires precision tools.\n\nWe are proud to introduce {clean_p_name} from {clean_b_name}.\n\nKey Highlights:\n• Engineered for {target_audience}\n• Streamlined for maximum return on investment\n• Designed to help you achieve {campaign_goal}\n\nRead our full launch announcement and discover how {clean_b_name} is driving industry innovation: [Link]",
            "x_post": f"🚀 Big news! Introducing {clean_p_name} by {clean_b_name}. The ultimate game-changer for {target_audience} in {clean_ind}.\n\nReady to elevate your results? Get started today 👇\nhttps://{biz_slug.lower()}.com/{tag_slug.lower()}",
            "google_ad_copy": f"Headline 1: Official {clean_p_name} | Headline 2: Best Solution for {clean_ind}\nDescription: Transform your workflow with {clean_b_name}. Designed for {target_audience}. Claim your risk-free trial today!"
        },
        "email_campaign": {
            "subject": f"Introducing {clean_p_name}: Designed for your success",
            "body": f"Hi {{First_Name}},\n\nIf you've been searching for a better way to tackle challenges in {clean_ind}, we have exciting news.\n\nToday, {clean_b_name} is officially launching {clean_p_name} – built ground-up to help {target_audience} achieve {campaign_goal}.\n\nHere is what makes {clean_p_name} different:\n1. Tailored specifically to your goals.\n2. Proven efficiency gains from day one.\n3. Backed by world-class support from the {clean_b_name} team.\n\nWe would love for you to experience it firsthand.\n\nBest regards,\nThe {clean_b_name} Team",
            "cta": f"Explore {clean_p_name} Now"
        },
        "call_to_action": f"Unlock Your Free Trial of {clean_p_name} Today - Built by {clean_b_name}",
        "seo": {
            "seo_title": f"{clean_p_name} by {clean_b_name} | Premier {clean_ind} Solution",
            "seo_description": f"Discover {clean_p_name} from {clean_b_name}. Built for {target_audience} to achieve {campaign_goal}. Learn more and get started today!",
            "keywords": [
                clean_p_name,
                clean_b_name,
                f"{clean_ind} tools",
                f"best {clean_ind} solution",
                f"{clean_p_name} offer"
            ],
            "hashtags": [
                f"#{tag_slug}",
                f"#{biz_slug}",
                f"#{re.sub(r'[^a-zA-Z]', '', clean_ind)}",
                "#MarketingCampaign",
                "#ProductLaunch"
            ]
        },
        "landing_page": {
            "headline": f"Revolutionize Your {clean_ind} Experience with {clean_p_name}",
            "description": f"Join forward-thinking {target_audience} using {clean_b_name} to streamline operations, save time, and achieve {campaign_goal} effortlessly."
        },
        "visuals": {
            "image_prompt": f"Modern minimalist product hero image for {clean_p_name} by {clean_b_name}, sleek aesthetics, vibrant brand colors, glassmorphic UI elements, studio lighting, 8k resolution, professional marketing banner style.",
            "reel_ideas": [
                f"Before & After: Show the pain point in {clean_ind} vs. the seamless experience with {clean_p_name}.",
                f"3 Secrets to achieving {campaign_goal} featuring quick tips with {clean_b_name}.",
                f"Behind-the-scenes building {clean_p_name} for {target_audience}."
            ],
            "video_script": f"[Visual: Fast-paced energetic intro with dynamic text overlays showing common {clean_ind} friction]\n[Audio/Voiceover: 'Tired of wasting time on outdated solutions?']\n[Visual: Clean transition to {clean_p_name} interface mockup and happy user]\n[Audio: 'Meet {clean_p_name} by {clean_b_name}. The modern way for {target_audience} to win.']\n[Visual: Screen displaying CTA button with animated click]\n[Audio: 'Click the link below and get started in under 60 seconds.']"
        },
        "content_calendar": [
            { "day": 1, "title": "Official Teaser & Launch Announcement", "platform": "Instagram", "content_type": "Carousel Post", "description": f"High-visual carousel breaking down top 3 features of {clean_p_name}.", "posting_time": "09:00 AM" },
            { "day": 2, "title": "Industry Thought Leadership", "platform": "LinkedIn", "content_type": "Text & Graphic", "description": f"Deep-dive post on solving challenges in {clean_ind}.", "posting_time": "08:30 AM" },
            { "day": 3, "title": "Interactive Q&A & Thread", "platform": "X", "content_type": "Thread", "description": "5-part Twitter thread unpacking the USP and answering top user questions.", "posting_time": "12:00 PM" },
            { "day": 4, "title": "VIP Email Invitation", "platform": "Email", "content_type": "Direct Email", "description": f"Exclusive early access email broadcast for {clean_p_name}.", "posting_time": "10:00 AM" },
            { "day": 5, "title": "Social Proof & Customer Story", "platform": "Facebook", "content_type": "Image & Link", "description": "Highlighting early tester feedback and performance stats.", "posting_time": "02:00 PM" },
            { "day": 6, "title": "Short-Form Video / Reel", "platform": "Instagram", "content_type": "Reel", "description": "15-second high energy video demonstrating key benefit.", "posting_time": "06:00 PM" },
            { "day": 7, "title": "Weekly Recap & Direct CTA Push", "platform": "Omnichannel", "content_type": "Paid Search & Social", "description": "Retargeting campaign push directing engaged visitors to trial page.", "posting_time": "All Day" }
        ],
        "marketing_plan_30d": [
            { "week": 1, "focus": "Launch & Awareness", "key_activities": [f"Publish initial announcement content for {clean_p_name}.", "Activate search & social retargeting pixel.", "Send VIP welcome broadcast."] },
            { "week": 2, "focus": "Education & Engagement", "key_activities": ["Release short video tutorials and Reels.", "Host live Q&A session or webinar.", "Publish SEO blog post targeted at core keywords."] },
            { "week": 3, "focus": "Conversion & Lead Push", "key_activities": ["Run high-intent Google Search Ads.", "Distribute case studies and customer testimonials.", "Offer limited-time incentive or bonus."] },
            { "week": 4, "focus": "Optimization & Retention", "key_activities": ["Analyze CTR, CPC, and conversion rates.", "Optimize top-performing ad copy.", "Plan follow-up email nurturing sequence."] }
        ],
        "budget_plan": {
            "allocation": [
                { "channel": "Paid Social Ads (IG / FB / LinkedIn)", "percentage": 45, "estimated_spend": f"{budget} (45%)" },
                { "channel": "Google Search Ads", "percentage": 30, "estimated_spend": f"{budget} (30%)" },
                { "channel": "Creative & Video Assets", "percentage": 15, "estimated_spend": f"{budget} (15%)" },
                { "channel": "Email & Tools", "percentage": 10, "estimated_spend": f"{budget} (10%)" }
            ],
            "strategy": f"Focus 75% of performance budget on top funnel search and paid social ads targeting {target_audience} in {location}. Re-invest returns into highest converting keywords."
        },
        "estimated_kpis": [
            { "metric": "Total Reach / Impressions", "target": "50,000 - 150,000", "timeframe": "First 30 Days" },
            { "metric": "Click-Through Rate (CTR)", "target": "2.8% - 4.2%", "timeframe": "First 30 Days" },
            { "metric": "Conversion Rate", "target": "4.5% - 8.0%", "timeframe": "First 30 Days" },
            { "metric": "Estimated ROAS", "target": "3.5x Return", "timeframe": "First 30 Days" }
        ],
        "recommended_posting_times": {
            "Instagram": "09:00 AM & 07:00 PM",
            "LinkedIn": "08:00 AM & 12:00 PM",
            "Facebook": "01:00 PM & 04:00 PM",
            "X": "10:00 AM & 03:00 PM",
            "Email": "Tuesday & Thursday 10:00 AM"
        }
    }
