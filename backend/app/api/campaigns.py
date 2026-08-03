import json
from typing import List, Optional
# pyrefly: ignore [missing-import]
from fastapi import APIRouter, Depends, HTTPException, Query
# pyrefly: ignore [missing-import]
from fastapi.responses import PlainTextResponse
# pyrefly: ignore [missing-import]
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.db.models import Campaign, Favorite, User
from app.schemas.campaign import (
    CampaignCreate,
    CampaignOut,
    CampaignUpdate,
    FavoriteToggle,
    ExportRequest
)
from app.core.security import get_current_user
from app.services.ai_service import generate_ai_campaign
from app.services.export_service import format_campaign_markdown
from app.config import settings

router = APIRouter(tags=["Campaigns"])

@router.post("/campaign/generate", response_model=CampaignOut)
def create_and_generate_campaign(
    campaign_in: CampaignCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    api_key = campaign_in.custom_api_key or settings.OPENAI_API_KEY
    
    # Generate structured campaign using AI service
    ai_json = generate_ai_campaign(
        business_name=campaign_in.business_name,
        product_name=campaign_in.product_name,
        business_description=campaign_in.business_description,
        industry=campaign_in.industry,
        target_audience=campaign_in.target_audience,
        location=campaign_in.location,
        budget=campaign_in.budget,
        campaign_goal=campaign_in.campaign_goal,
        marketing_platform=campaign_in.marketing_platform,
        campaign_duration=campaign_in.campaign_duration,
        tone=campaign_in.tone,
        additional_instructions=campaign_in.additional_instructions,
        api_key=api_key
    )

    db_campaign = Campaign(
        user_id=current_user.id,
        business_name=campaign_in.business_name,
        product_name=campaign_in.product_name,
        industry=campaign_in.industry,
        audience=campaign_in.target_audience,
        platform=campaign_in.marketing_platform,
        tone=campaign_in.tone,
        budget=campaign_in.budget,
        duration=campaign_in.campaign_duration,
        campaign_goal=campaign_in.campaign_goal,
        ai_response_json=json.dumps(ai_json),
        is_favorite=False
    )
    
    db.add(db_campaign)
    db.commit()
    db.refresh(db_campaign)

    res_dict = db_campaign.__dict__.copy()
    res_dict["ai_response_json"] = ai_json
    return res_dict

@router.get("/campaigns", response_model=List[CampaignOut])
def get_user_campaigns(
    q: Optional[str] = Query(None, description="Search query"),
    platform: Optional[str] = Query(None),
    goal: Optional[str] = Query(None),
    favorites_only: bool = False,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(Campaign).filter(Campaign.user_id == current_user.id)
    
    if favorites_only:
        query = query.filter(Campaign.is_favorite == True)
    if platform and platform != "All":
        query = query.filter(Campaign.platform == platform)
    if goal and goal != "All":
        query = query.filter(Campaign.campaign_goal.ilike(f"%{goal}%"))
    if q:
        search_fmt = f"%{q}%"
        query = query.filter(
            (Campaign.business_name.ilike(search_fmt)) |
            (Campaign.product_name.ilike(search_fmt)) |
            (Campaign.industry.ilike(search_fmt)) |
            (Campaign.campaign_goal.ilike(search_fmt))
        )
        
    campaigns = query.order_by(Campaign.created_at.desc()).all()

    result = []
    for c in campaigns:
        cdict = c.__dict__.copy()
        try:
            cdict["ai_response_json"] = json.loads(c.ai_response_json)
        except Exception:
            cdict["ai_response_json"] = {}
        result.append(cdict)
        
    return result

@router.get("/campaign/{campaign_id}", response_model=CampaignOut)
def get_campaign_by_id(
    campaign_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    campaign = db.query(Campaign).filter(
        Campaign.id == campaign_id,
        Campaign.user_id == current_user.id
    ).first()
    
    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")
        
    cdict = campaign.__dict__.copy()
    try:
        cdict["ai_response_json"] = json.loads(campaign.ai_response_json)
    except Exception:
        cdict["ai_response_json"] = {}
        
    return cdict

@router.put("/campaign/{campaign_id}", response_model=CampaignOut)
def update_campaign(
    campaign_id: str,
    campaign_in: CampaignUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    campaign = db.query(Campaign).filter(
        Campaign.id == campaign_id,
        Campaign.user_id == current_user.id
    ).first()
    
    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")

    if campaign_in.business_name:
        campaign.business_name = campaign_in.business_name
    if campaign_in.product_name:
        campaign.product_name = campaign_in.product_name
    if campaign_in.campaign_goal:
        campaign.campaign_goal = campaign_in.campaign_goal
    if campaign_in.tone:
        campaign.tone = campaign_in.tone

    db.commit()
    db.refresh(campaign)

    cdict = campaign.__dict__.copy()
    try:
        cdict["ai_response_json"] = json.loads(campaign.ai_response_json)
    except Exception:
        cdict["ai_response_json"] = {}
        
    return cdict

@router.delete("/campaign/{campaign_id}")
def delete_campaign(
    campaign_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    campaign = db.query(Campaign).filter(
        Campaign.id == campaign_id,
        Campaign.user_id == current_user.id
    ).first()
    
    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")
        
    db.delete(campaign)
    db.commit()
    return {"message": "Campaign deleted successfully"}

@router.post("/campaign/favorite")
def toggle_favorite(
    fav_in: FavoriteToggle,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    campaign = db.query(Campaign).filter(
        Campaign.id == fav_in.campaign_id,
        Campaign.user_id == current_user.id
    ).first()
    
    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")
        
    campaign.is_favorite = not campaign.is_favorite
    
    # Manage Favorite join model
    fav = db.query(Favorite).filter(
        Favorite.user_id == current_user.id,
        Favorite.campaign_id == campaign.id
    ).first()
    
    if campaign.is_favorite and not fav:
        new_fav = Favorite(user_id=current_user.id, campaign_id=campaign.id)
        db.add(new_fav)
    elif not campaign.is_favorite and fav:
        db.delete(fav)

    db.commit()
    db.refresh(campaign)

    return {"id": campaign.id, "is_favorite": campaign.is_favorite}

@router.post("/campaign/export")
def export_campaign(
    req: ExportRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    campaign = db.query(Campaign).filter(
        Campaign.id == req.campaign_id,
        Campaign.user_id == current_user.id
    ).first()
    
    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")

    cdict = campaign.__dict__.copy()
    try:
        cdict["ai_response_json"] = json.loads(campaign.ai_response_json)
    except Exception:
        cdict["ai_response_json"] = {}

    md_content = format_campaign_markdown(cdict)

    if req.format.lower() == "markdown":
        return PlainTextResponse(content=md_content, media_type="text/markdown")
    
    return {"markdown": md_content, "campaign_name": cdict["ai_response_json"].get("campaign_name", "Campaign")}
