import React, { useState } from 'react';
import { Sparkles, Zap, Building2, Package, Target, DollarSign, Globe, Sliders, Layers, Sparkle } from 'lucide-react';
import { CampaignInput } from '../../types/campaign';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface CampaignFormProps {
  onSubmit: (input: CampaignInput) => void;
  isLoading: boolean;
}

const PRESET_TEMPLATES = [
  {
    label: '🚀 SaaS App Launch',
    data: {
      business_name: 'WorkflowPulse AI',
      product_name: 'PulseFlow 2.0',
      business_description: 'An AI-powered project automation tool for remote software teams.',
      industry: 'Software & Technology',
      target_audience: 'CTOs, Engineering Managers, and Startup Founders',
      location: 'North America & Europe',
      budget: '$2,500 - $5,000',
      campaign_goal: 'Lead Generation & Free Trial Signups',
      marketing_platform: 'LinkedIn',
      campaign_duration: '30 Days',
      tone: 'Professional',
      additional_instructions: 'Emphasize time saved per developer and seamless GitHub integration.'
    }
  },
  {
    label: '🛍️ E-Commerce Summer Sale',
    data: {
      business_name: 'Lumina Eco Wear',
      product_name: 'OceanBreath Activewear Line',
      business_description: 'Sustainable, high-performance athletic apparel made from recycled ocean plastics.',
      industry: 'Fashion & E-Commerce',
      target_audience: 'Eco-conscious fitness enthusiasts aged 22-40',
      location: 'Global',
      budget: '$1,000 - $2,500',
      campaign_goal: 'Direct Product Sales & Brand Awareness',
      marketing_platform: 'Instagram',
      campaign_duration: '14 Days',
      tone: 'Friendly',
      additional_instructions: 'Focus on vibrant visuals, eco-friendly certifications, and a 20% discount code.'
    }
  },
  {
    label: '🏋️ Local Gym Membership Drive',
    data: {
      business_name: 'Apex Athletics',
      product_name: '30-Day VIP Fitness Pass',
      business_description: 'Boutique functional fitness and personal training facility.',
      industry: 'Fitness & Wellness',
      target_audience: 'Local busy professionals seeking structured workouts',
      location: 'Austin, Texas',
      budget: '$500 - $1,000',
      campaign_goal: 'Local Walk-Ins & Free Consultation Calls',
      marketing_platform: 'Facebook',
      campaign_duration: '30 Days',
      tone: 'Inspirational',
      additional_instructions: 'Highlight community atmosphere, zero contract pressure, and expert coaches.'
    }
  }
];

export const CampaignForm: React.FC<CampaignFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<CampaignInput>({
    business_name: '',
    product_name: '',
    business_description: '',
    industry: 'Software & Technology',
    target_audience: '',
    location: 'Global',
    budget: '$1,000 - $5,000',
    campaign_goal: 'Brand Awareness & Lead Generation',
    marketing_platform: 'Omnichannel',
    campaign_duration: '30 Days',
    tone: 'Professional',
    additional_instructions: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: keyof CampaignInput, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const applyPreset = (presetData: CampaignInput) => {
    setFormData(presetData);
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.business_name.trim()) newErrors.business_name = 'Business name is required';
    if (!formData.product_name.trim()) newErrors.product_name = 'Product name is required';
    if (!formData.business_description.trim()) newErrors.business_description = 'Description is required';
    if (!formData.target_audience.trim()) newErrors.target_audience = 'Target audience is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
  };

  return (
    <Card className="max-w-4xl mx-auto border-brand-500/20 shadow-xl">
      
      {/* Preset Bar */}
      <div className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-brand-950/40 via-indigo-950/30 to-purple-950/40 border border-brand-500/30">
        <div className="flex items-center gap-2 mb-3 text-xs font-bold text-brand-400 uppercase tracking-wider">
          <Zap className="w-4 h-4 text-amber-400" />
          <span>Quick Preset Templates (1-Click Fill)</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESET_TEMPLATES.map((tmpl) => (
            <button
              key={tmpl.label}
              type="button"
              onClick={() => applyPreset(tmpl.data)}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-200 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl transition-all hover:scale-105"
            >
              {tmpl.label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Section 1: Business & Product */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-xl bg-brand-500/10 text-brand-500 font-bold text-xs">01</div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Business & Product Core</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Business Name *"
              placeholder="e.g. Acme Corp / Lumina Eco Wear"
              value={formData.business_name}
              onChange={(e) => handleChange('business_name', e.target.value)}
              error={errors.business_name}
              icon={<Building2 className="w-4 h-4" />}
            />
            <Input
              label="Product or Service Name *"
              placeholder="e.g. OceanBreath Activewear"
              value={formData.product_name}
              onChange={(e) => handleChange('product_name', e.target.value)}
              error={errors.product_name}
              icon={<Package className="w-4 h-4" />}
            />
          </div>

          <div className="mt-4">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Business & Offer Description *
            </label>
            <textarea
              rows={3}
              placeholder="Describe what your product does, key features, and why customers love it..."
              value={formData.business_description}
              onChange={(e) => handleChange('business_description', e.target.value)}
              className={`w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-950 border rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-slate-900 dark:text-slate-100 placeholder-slate-400 ${
                errors.business_description ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
              }`}
            />
            {errors.business_description && (
              <p className="mt-1 text-xs text-rose-500 font-medium">{errors.business_description}</p>
            )}
          </div>
        </div>

        <hr className="border-slate-200 dark:border-slate-800" />

        {/* Section 2: Audience & Goal */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-xl bg-accent-purple/10 text-accent-purple font-bold text-xs">02</div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Audience & Objectives</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Industry *"
              placeholder="e.g. E-Commerce, Software, Healthcare"
              value={formData.industry}
              onChange={(e) => handleChange('industry', e.target.value)}
            />
            <Input
              label="Target Audience *"
              placeholder="e.g. Eco-conscious athletes aged 20-35"
              value={formData.target_audience}
              onChange={(e) => handleChange('target_audience', e.target.value)}
              error={errors.target_audience}
              icon={<Target className="w-4 h-4" />}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <Input
              label="Location / Market"
              placeholder="e.g. Global, North America, Austin TX"
              value={formData.location || ''}
              onChange={(e) => handleChange('location', e.target.value)}
              icon={<Globe className="w-4 h-4" />}
            />
            <Select
              label="Estimated Budget"
              value={formData.budget || '$1,000 - $5,000'}
              onChange={(e) => handleChange('budget', e.target.value)}
              options={[
                { value: 'Under $500', label: 'Under $500' },
                { value: '$500 - $1,000', label: '$500 - $1,000' },
                { value: '$1,000 - $5,000', label: '$1,000 - $5,000' },
                { value: '$5,000 - $10,000', label: '$5,000 - $10,000' },
                { value: '$10,000+', label: '$10,000+' }
              ]}
            />
            <Select
              label="Campaign Duration"
              value={formData.campaign_duration || '30 Days'}
              onChange={(e) => handleChange('campaign_duration', e.target.value)}
              options={[
                { value: '7 Days', label: '7 Days' },
                { value: '14 Days', label: '14 Days' },
                { value: '30 Days', label: '30 Days' },
                { value: '60 Days', label: '60 Days' },
                { value: '90 Days', label: '90 Days' }
              ]}
            />
          </div>
        </div>

        <hr className="border-slate-200 dark:border-slate-800" />

        {/* Section 3: Platform, Tone & Custom Instructions */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-xl bg-accent-pink/10 text-accent-pink font-bold text-xs">03</div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Platform & Brand Tone</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Primary Platform"
              value={formData.marketing_platform}
              onChange={(e) => handleChange('marketing_platform', e.target.value)}
              options={[
                { value: 'Omnichannel', label: 'Omnichannel (All Platforms)' },
                { value: 'Instagram', label: 'Instagram' },
                { value: 'Facebook', label: 'Facebook' },
                { value: 'LinkedIn', label: 'LinkedIn' },
                { value: 'X', label: 'X (Twitter)' },
                { value: 'Google Ads', label: 'Google Ads' },
                { value: 'Email', label: 'Email Newsletter' }
              ]}
            />
            <Select
              label="Brand Tone"
              value={formData.tone}
              onChange={(e) => handleChange('tone', e.target.value)}
              options={[
                { value: 'Professional', label: 'Professional & Polished' },
                { value: 'Friendly', label: 'Friendly & Approachable' },
                { value: 'Luxury', label: 'Luxury & Exclusive' },
                { value: 'Casual', label: 'Casual & Relaxed' },
                { value: 'Funny', label: 'Funny & Witty' },
                { value: 'Inspirational', label: 'Inspirational & Empowering' }
              ]}
            />
            <Input
              label="Primary Goal"
              placeholder="e.g. Brand Awareness, Leads, Sales"
              value={formData.campaign_goal}
              onChange={(e) => handleChange('campaign_goal', e.target.value)}
            />
          </div>

          <div className="mt-4">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Additional Instructions / Special Offers (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Include discount code SUMMER20, emphasize free shipping, mention 24/7 support..."
              value={formData.additional_instructions || ''}
              onChange={(e) => handleChange('additional_instructions', e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Submit CTA */}
        <div className="pt-4 flex justify-end">
          <Button
            type="submit"
            size="lg"
            isLoading={isLoading}
            className="w-full sm:w-auto px-8"
          >
            <Sparkles className="w-5 h-5 text-white" />
            <span>Generate Full AI Campaign</span>
          </Button>
        </div>

      </form>
    </Card>
  );
};
