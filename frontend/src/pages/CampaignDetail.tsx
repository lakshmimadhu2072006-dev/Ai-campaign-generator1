import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Campaign } from '../types/campaign';
import { campaignApi } from '../services/api';
import { CampaignDetailView } from '../components/campaign/CampaignDetailView';
import { Skeleton } from '../components/ui/Skeleton';
import { Card } from '../components/ui/Card';

export const CampaignDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadCampaign(id);
    }
  }, [id]);

  const loadCampaign = async (campaignId: string) => {
    setIsLoading(true);
    try {
      const data = await campaignApi.getById(campaignId);
      setCampaign(data);
    } catch (err: any) {
      setError(err.message || 'Campaign not found');
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleFavorite = async (campaignId: string) => {
    if (campaign) {
      const res = await campaignApi.toggleFavorite(campaignId);
      setCampaign({ ...campaign, is_favorite: res.is_favorite });
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (error || !campaign) {
    return (
      <Card className="max-w-md mx-auto text-center py-12 space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Campaign Not Found</h2>
        <p className="text-xs text-slate-500">The campaign you requested could not be loaded.</p>
        <button
          onClick={() => navigate('/history')}
          className="px-4 py-2 text-xs font-semibold text-white bg-brand-600 rounded-xl"
        >
          Return to History
        </button>
      </Card>
    );
  }

  return (
    <CampaignDetailView
      campaign={campaign}
      onToggleFavorite={handleToggleFavorite}
      onBack={() => navigate('/history')}
    />
  );
};
