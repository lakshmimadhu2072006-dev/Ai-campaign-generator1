import React, { useEffect, useState } from 'react';
import { Search, Filter, History as HistoryIcon, Star, RefreshCw } from 'lucide-react';
import { Campaign } from '../types/campaign';
import { campaignApi } from '../services/api';
import { CampaignCard } from '../components/history/CampaignCard';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { CampaignSkeletonCard } from '../components/ui/Skeleton';
import { useToast } from '../context/ToastContext';

interface HistoryProps {
  favoritesOnly?: boolean;
}

export const History: React.FC<HistoryProps> = ({ favoritesOnly = false }) => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('All');
  const [isFavOnly, setIsFavOnly] = useState(favoritesOnly);
  const { showToast } = useToast();

  useEffect(() => {
    setIsFavOnly(favoritesOnly);
  }, [favoritesOnly]);

  useEffect(() => {
    loadCampaigns();
  }, [searchQuery, selectedPlatform, isFavOnly]);

  const loadCampaigns = async () => {
    setIsLoading(true);
    try {
      const data = await campaignApi.getAll({
        q: searchQuery,
        platform: selectedPlatform,
        favorites_only: isFavOnly
      });
      setCampaigns(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleFavorite = async (id: string) => {
    await campaignApi.toggleFavorite(id);
    loadCampaigns();
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this campaign?')) {
      await campaignApi.delete(id);
      showToast('info', 'Campaign deleted');
      loadCampaigns();
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {/* Header & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            {isFavOnly ? <Star className="w-6 h-6 text-amber-400 fill-amber-400" /> : <HistoryIcon className="w-6 h-6 text-brand-500" />}
            <span>{isFavOnly ? 'Favorite Campaigns' : 'Campaign History'}</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Search, filter, export, and manage all your AI-generated marketing suites.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-full sm:w-64">
            <Input
              placeholder="Search by business, product, or goal..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={<Search className="w-4 h-4" />}
            />
          </div>

          <div className="w-40">
            <Select
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
              options={[
                { value: 'All', label: 'All Platforms' },
                { value: 'Omnichannel', label: 'Omnichannel' },
                { value: 'Instagram', label: 'Instagram' },
                { value: 'Facebook', label: 'Facebook' },
                { value: 'LinkedIn', label: 'LinkedIn' },
                { value: 'X', label: 'X (Twitter)' },
                { value: 'Google Ads', label: 'Google Ads' },
                { value: 'Email', label: 'Email' }
              ]}
            />
          </div>

          <button
            onClick={() => setIsFavOnly(!isFavOnly)}
            className={`px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              isFavOnly
                ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30'
                : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Star className={`w-4 h-4 ${isFavOnly ? 'fill-amber-400' : ''}`} />
            <span>Favorites</span>
          </button>
        </div>
      </div>

      {/* Grid List */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <CampaignSkeletonCard />
          <CampaignSkeletonCard />
          <CampaignSkeletonCard />
        </div>
      ) : campaigns.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
            No campaigns found matching your search or filters.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {campaigns.map((c) => (
            <CampaignCard
              key={c.id}
              campaign={c}
              onToggleFavorite={handleToggleFavorite}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

    </div>
  );
};
