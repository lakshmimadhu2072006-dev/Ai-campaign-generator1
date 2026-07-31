import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wand2, Sparkles } from 'lucide-react';
import { CampaignInput, Campaign } from '../types/campaign';
import { campaignApi } from '../services/api';
import { CampaignForm } from '../components/generator/CampaignForm';
import { AIProgressIndicator } from '../components/generator/AIProgressIndicator';
import { CampaignDetailView } from '../components/campaign/CampaignDetailView';
import { useToast } from '../context/ToastContext';

export const Generator: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCampaign, setGeneratedCampaign] = useState<Campaign | null>(null);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleGenerate = async (input: CampaignInput) => {
    setIsGenerating(true);
    setGeneratedCampaign(null);

    try {
      const campaign = await campaignApi.generate(input);
      setGeneratedCampaign(campaign);
      showToast('success', 'Campaign Generated!', 'Your AI marketing campaign is ready for review.');
    } catch (err) {
      console.error(err);
      showToast('error', 'Generation Failed', 'An error occurred while building your campaign.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleToggleFavorite = async (id: string) => {
    if (generatedCampaign) {
      const res = await campaignApi.toggleFavorite(id);
      setGeneratedCampaign({ ...generatedCampaign, is_favorite: res.is_favorite });
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {!generatedCampaign && (
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-semibold border border-brand-500/20">
            <Wand2 className="w-3.5 h-3.5" /> AI Campaign Studio
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Generate End-to-End <span className="text-gradient">Marketing Campaigns</span>
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Fill in your business details below or select a quick preset. Our AI will generate complete copy, SEO metadata, email sequences, visual prompts, and calendar assets in seconds.
          </p>
        </div>
      )}

      {isGenerating ? (
        <AIProgressIndicator />
      ) : generatedCampaign ? (
        <div>
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={() => setGeneratedCampaign(null)}
              className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
            >
              &larr; Create Another Campaign
            </button>
          </div>
          <CampaignDetailView
            campaign={generatedCampaign}
            onToggleFavorite={handleToggleFavorite}
          />
        </div>
      ) : (
        <CampaignForm onSubmit={handleGenerate} isLoading={isGenerating} />
      )}

    </div>
  );
};
