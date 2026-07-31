import json
from typing import Dict, Any

def format_campaign_markdown(campaign_data: Dict[str, Any]) -> str:
    ai = campaign_data.get("ai_response_json", {})
    if isinstance(ai, str):
        try:
            ai = json.loads(ai)
        except Exception:
            ai = {}

    c_name = ai.get("campaign_name", "AI Marketing Campaign")
    summary = ai.get("summary", "")
    strategy = ai.get("strategy", "")
    usp = ai.get("unique_selling_proposition", "")
    persona = ai.get("target_persona", {})
    social = ai.get("social_posts", {})
    email = ai.get("email_campaign", {})
    seo = ai.get("seo", {})
    visuals = ai.get("visuals", {})
    calendar = ai.get("content_calendar", [])
    plan_30d = ai.get("marketing_plan_30d", [])
    budget = ai.get("budget_plan", {})
    kpis = ai.get("estimated_kpis", [])
    times = ai.get("recommended_posting_times", {})

    md = f"""# {c_name}

## 📌 Executive Summary
{summary}

## 🎯 Unique Selling Proposition (USP)
{usp}

## 🧠 Marketing Strategy
{strategy}

---

## 👤 Target Persona: {persona.get("name", "Target Audience")}
- **Demographics:** {persona.get("demographics", "")}
- **Pain Points:** {", ".join(persona.get("pain_points", []))}
- **Desires:** {", ".join(persona.get("desires", []))}

---

## 📱 Social Media Copy

### Instagram Caption
```text
{social.get("instagram_caption", "")}
```

### Facebook Caption
```text
{social.get("facebook_caption", "")}
```

### LinkedIn Post
```text
{social.get("linkedin_post", "")}
```

### X (Twitter) Post
```text
{social.get("x_post", "")}
```

### Google Ad Copy
```text
{social.get("google_ad_copy", "")}
```

---

## ✉️ Email Campaign
- **Subject Line:** {email.get("subject", "")}
- **Call-to-Action (CTA):** {email.get("cta", "")}

```text
{email.get("body", "")}
```

---

## 🔍 SEO & Web Copy
- **SEO Title:** {seo.get("seo_title", "")}
- **Meta Description:** {seo.get("seo_description", "")}
- **Keywords:** {", ".join(seo.get("keywords", []))}
- **Hashtags:** {" ".join(seo.get("hashtags", []))}

---

## 🎨 Creative & Visual Assets
- **AI Image Prompt:** {visuals.get("image_prompt", "")}
- **Video Script:**
{visuals.get("video_script", "")}

---

## 📅 7-Day Content Calendar
| Day | Title | Platform | Type | Posting Time |
| --- | --- | --- | --- | --- |
"""
    for item in calendar:
        md += f"| Day {item.get('day')} | {item.get('title')} | {item.get('platform')} | {item.get('content_type')} | {item.get('posting_time')} |\n"

    md += "\n---\n\n## 📈 30-Day Marketing Plan\n"
    for week in plan_30d:
        md += f"### Week {week.get('week')}: {week.get('focus')}\n"
        for act in week.get("key_activities", []):
            md += f"- {act}\n"

    md += "\n---\n\n## 📊 Estimated KPIs & Recommended Posting Times\n"
    for kpi in kpis:
        md += f"- **{kpi.get('metric')}:** {kpi.get('target')} ({kpi.get('timeframe')})\n"

    md += "\n**Recommended Posting Times:**\n"
    for plat, time_val in times.items():
        md += f"- **{plat}:** {time_val}\n"

    return md
