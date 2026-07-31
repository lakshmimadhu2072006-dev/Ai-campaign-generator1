import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Wand2, Star, TrendingUp, Clock, Layers, PlusCircle, ArrowRight } from 'lucide-react';
import { Campaign } from '../types/campaign';
import { campaignApi } from '../services/api';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CampaignCard } from '../components/history/CampaignCard';
import { CampaignSkeletonCard } from '../components/ui/Skeleton';
import { useAuth } from '../context/AuthContext';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    setIsLoading(true);
    try {
      const data = await campaignApi.getAll();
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
      loadCampaigns();
    }
  };

  const favorites = campaigns.filter(c => c.is_favorite);
  const totalCampaigns = campaigns.length;

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Hero Welcome Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-brand-950 via-slate-900 to-indigo-950 text-white border border-brand-500/30 relative overflow-hidden shadow-glow">
        <div className="absolute right-0 top-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold border border-brand-500/30">
            <Sparkles className="w-3.5 h-3.5" /> Next-Gen AI Campaign Studio
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Welcome back, <span className="text-gradient">{user?.name || 'Marketer'}</span>!
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Generate high-converting, omni-channel campaigns including social copy, email sequences, SEO assets, visual prompts, and 30-day roadmaps in seconds.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link to="/generate">
              <Button size="lg" className="shadow-glow">
                <Wand2 className="w-4 h-4" /> Start AI Campaign Generator
              </Button>
            </Link>
            <Link to="/history">
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">
                View All Campaigns ({totalCampaigns})
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-brand-500/10 text-brand-500">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Total Campaigns</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white">{totalCampaigns}</span>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500">
            <Star className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Favorites</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white">{favorites.length}</span>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Avg Creation Speed</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">&lt; 15s</span>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-accent-purple/10 text-accent-purple">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Time Saved</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">~{totalCampaigns * 4} hrs</span>
          </div>
        </Card>
      </div>

      {/* Recent Campaigns Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recent Campaigns</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Access and edit your latest marketing suites</p>
          </div>
          <Link to="/history" className="text-xs font-semibold text-brand-600 dark:text-brand-400 flex items-center gap-1 hover:underline">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CampaignSkeletonCard />
            <CampaignSkeletonCard />
            <CampaignSkeletonCard />
          </div>
        ) : campaigns.length === 0 ? (
          <Card className="text-center py-12 space-y-4">
            <div className="w-16 h-16 rounded-full bg-brand-500/10 text-brand-500 flex items-center justify-center mx-auto">
              <Wand2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">No campaigns generated yet</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1">
                Create your first complete AI marketing campaign in seconds using our guided prompt generator.
              </p>
            </div>
            <Link to="/generate">
              <Button size="md">
                <PlusCircle className="w-4 h-4" /> Create First Campaign
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {campaigns.slice(0, 3).map((c) => (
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

    </div>
  );
};
