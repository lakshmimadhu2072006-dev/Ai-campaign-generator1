# pyrefly: ignore [missing-import]
from pydantic import BaseModel
from typing import Optional, Dict, Any
from datetime import datetime

class CampaignCreate(BaseModel):
    business_name: str
    product_name: str
    business_description: str
    industry: str
    target_audience: str
    location: Optional[str] = "Global"
    budget: Optional[str] = "$1,000 - $5,000"
    campaign_goal: str
    marketing_platform: str = "Omnichannel"
    campaign_duration: Optional[str] = "30 Days"
    tone: str = "Professional"
    additional_instructions: Optional[str] = None
    custom_api_key: Optional[str] = None

class CampaignUpdate(BaseModel):
    business_name: Optional[str] = None
    product_name: Optional[str] = None
    campaign_goal: Optional[str] = None
    tone: Optional[str] = None

class CampaignOut(BaseModel):
    id: str
    user_id: str
    business_name: str
    product_name: str
    industry: str
    audience: str
    platform: str
    tone: str
    budget: Optional[str] = None
    duration: Optional[str] = None
    campaign_goal: str
    ai_response_json: Dict[str, Any]
    is_favorite: bool = False
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class FavoriteToggle(BaseModel):
    campaign_id: str

class ExportRequest(BaseModel):
    campaign_id: str
    format: str # 'markdown' | 'pdf' | 'docx'
