import React, { useState } from 'react';
import { 
  Sparkles, Star, Download, Copy, Check, Share2, Calendar, BarChart3, 
  Search, Megaphone, FileText, Palette, Users, DollarSign, Clock, Layers, ArrowLeft
} from 'lucide-react';
import { Campaign } from '../../types/campaign';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { exportService } from '../../services/exportService';
import { useToast } from '../../context/ToastContext';

interface CampaignDetailViewProps {
  campaign: Campaign;
  onToggleFavorite?: (id: string) => void;
  onBack?: () => void;
}

export const CampaignDetailView: React.FC<CampaignDetailViewProps> = ({
  campaign,
  onToggleFavorite,
  onBack
}) => {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'overview' | 'copy' | 'seo' | 'visuals' | 'calendar' | 'analytics'>('overview');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(campaign.is_favorite);

  const ai = campaign.ai_response_json;

  const handleCopyText = async (text: string, keyName: string) => {
    const success = await exportService.copyToClipboard(text);
    if (success) {
      setCopiedKey(keyName);
      showToast('success', 'Copied to Clipboard', `${keyName} content copied!`);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const handleFavoriteClick = () => {
    setIsFavorite(!isFavorite);
    if (onToggleFavorite) onToggleFavorite(campaign.id);
    showToast('info', isFavorite ? 'Removed from Favorites' : 'Added to Favorites');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12" id="printable-campaign">
      
      {/* Top Header Card */}
      <Card className="bg-gradient-to-r from-brand-950/90 via-slate-900 to-indigo-950 text-white border-brand-500/30 relative overflow-hidden shadow-glow">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            {onBack && (
              <button
                onClick={onBack}
                className="inline-flex items-center gap-1.5 text-xs text-brand-300 hover:text-white mb-2 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to History
              </button>
            )}
            <div className="flex items-center gap-3">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                {ai?.campaign_name || campaign.product_name}
              </h1>
              <button
                onClick={handleFavoriteClick}
                className="p-1.5 rounded-xl hover:bg-white/10 transition-colors"
                title={isFavorite ? 'Remove Favorite' : 'Mark as Favorite'}
              >
                <Star className={`w-6 h-6 ${isFavorite ? 'text-amber-400 fill-amber-400' : 'text-slate-400'}`} />
              </button>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Business: <span className="font-semibold text-white">{campaign.business_name}</span> &bull; Industry: <span className="font-semibold text-white">{campaign.industry}</span> &bull; Platform: <span className="font-semibold text-brand-300">{campaign.platform}</span>
            </p>
          </div>

          {/* Quick Action Export Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="border-white/20 text-white hover:bg-white/10"
              onClick={() => handleCopyText(exportService.generateMarkdown(campaign), 'Full Campaign')}
            >
              {copiedKey === 'Full Campaign' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>Copy All</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-white/20 text-white hover:bg-white/10"
              onClick={() => exportService.exportMarkdownFile(campaign)}
            >
              <Download className="w-4 h-4" />
              <span>Markdown</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-white/20 text-white hover:bg-white/10"
              onClick={() => exportService.exportDocxFile(campaign)}
            >
              <FileText className="w-4 h-4" />
              <span>DOCX</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => exportService.exportPdfFile('printable-campaign', ai?.campaign_name || campaign.product_name)}
            >
              <Download className="w-4 h-4" />
              <span>Print / PDF</span>
            </Button>
          </div>
        </div>

        {/* Campaign Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/10 text-xs">
          <div>
            <span className="text-slate-400 block">Goal</span>
            <span className="font-semibold text-slate-100">{campaign.campaign_goal}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Tone</span>
            <span className="font-semibold text-slate-100">{campaign.tone}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Budget</span>
            <span className="font-semibold text-slate-100">{campaign.budget || 'N/A'}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Duration</span>
            <span className="font-semibold text-slate-100">{campaign.duration || '30 Days'}</span>
          </div>
        </div>
      </Card>

      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto gap-2 p-1.5 rounded-2xl bg-slate-200/60 dark:bg-slate-900/60 border border-slate-300/40 dark:border-slate-800/40 no-scrollbar">
        {[
          { id: 'overview', label: 'Overview & Strategy', icon: Layers },
          { id: 'copy', label: 'Social & Email Copy', icon: Megaphone },
          { id: 'seo', label: 'SEO & Landing Page', icon: Search },
          { id: 'visuals', label: 'Creative & Visuals', icon: Palette },
          { id: 'calendar', label: 'Content Calendar', icon: Calendar },
          { id: 'analytics', label: 'Analytics & Budget', icon: BarChart3 },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT SECTIONS */}

      {/* TAB 1: OVERVIEW & STRATEGY */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-500" /> Executive Summary
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {ai?.summary}
            </p>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-l-4 border-l-brand-500">
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                🎯 Unique Selling Proposition (USP)
              </h3>
              <p className="text-sm font-medium text-brand-700 dark:text-brand-300 bg-brand-500/10 p-3 rounded-xl">
                "{ai?.unique_selling_proposition}"
              </p>
            </Card>

            <Card className="border-l-4 border-l-accent-purple">
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                🧠 Marketing Strategy
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {ai?.strategy}
              </p>
            </Card>
          </div>

          {/* Persona Card */}
          {ai?.target_persona && (
            <Card>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-accent-cyan" /> Target Customer Persona: {ai.target_persona.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{ai.target_persona.demographics}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20">
                  <h4 className="font-semibold text-sm text-rose-600 dark:text-rose-400 mb-2">Core Pain Points</h4>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                    {ai.target_persona.pain_points?.map((pt, i) => <li key={i}>{pt}</li>)}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <h4 className="font-semibold text-sm text-emerald-600 dark:text-emerald-400 mb-2">Key Desires & Goals</h4>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                    {ai.target_persona.desires?.map((ds, i) => <li key={i}>{ds}</li>)}
                  </ul>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* TAB 2: COPYWRITING & CONTENT */}
      {activeTab === 'copy' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Instagram */}
            <Card>
              <div className="flex justify-between items-center mb-3">
                <Badge variant="rose">Instagram Caption</Badge>
                <button
                  onClick={() => handleCopyText(ai?.social_posts?.instagram_caption || '', 'Instagram')}
                  className="text-xs font-semibold text-brand-600 dark:text-brand-400 flex items-center gap-1 hover:underline"
                >
                  {copiedKey === 'Instagram' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />} Copy
                </button>
              </div>
              <pre className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap font-sans bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                {ai?.social_posts?.instagram_caption}
              </pre>
            </Card>

            {/* LinkedIn */}
            <Card>
              <div className="flex justify-between items-center mb-3">
                <Badge variant="brand">LinkedIn Post</Badge>
                <button
                  onClick={() => handleCopyText(ai?.social_posts?.linkedin_post || '', 'LinkedIn')}
                  className="text-xs font-semibold text-brand-600 dark:text-brand-400 flex items-center gap-1 hover:underline"
                >
                  {copiedKey === 'LinkedIn' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />} Copy
                </button>
              </div>
              <pre className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap font-sans bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                {ai?.social_posts?.linkedin_post}
              </pre>
            </Card>

            {/* Facebook */}
            <Card>
              <div className="flex justify-between items-center mb-3">
                <Badge variant="accent">Facebook Post</Badge>
                <button
                  onClick={() => handleCopyText(ai?.social_posts?.facebook_caption || '', 'Facebook')}
                  className="text-xs font-semibold text-brand-600 dark:text-brand-400 flex items-center gap-1 hover:underline"
                >
                  {copiedKey === 'Facebook' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />} Copy
                </button>
              </div>
              <pre className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap font-sans bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                {ai?.social_posts?.facebook_caption}
              </pre>
            </Card>

            {/* X Post & Google Ads */}
            <Card>
              <div className="flex justify-between items-center mb-3">
                <Badge variant="amber">X (Twitter) & Google Ad</Badge>
                <button
                  onClick={() => handleCopyText(`${ai?.social_posts?.x_post}\n\n${ai?.social_posts?.google_ad_copy}`, 'X & Google')}
                  className="text-xs font-semibold text-brand-600 dark:text-brand-400 flex items-center gap-1 hover:underline"
                >
                  {copiedKey === 'X & Google' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />} Copy
                </button>
              </div>
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="font-bold text-slate-500 block mb-1">X Post</span>
                  <p className="text-slate-700 dark:text-slate-300">{ai?.social_posts?.x_post}</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="font-bold text-slate-500 block mb-1">Google Search Ad Copy</span>
                  <p className="text-slate-700 dark:text-slate-300">{ai?.social_posts?.google_ad_copy}</p>
                </div>
              </div>
            </Card>

          </div>

          {/* Email Campaign */}
          {ai?.email_campaign && (
            <Card>
              <div className="flex justify-between items-center mb-3">
                <Badge variant="emerald">Email Broadcast Campaign</Badge>
                <button
                  onClick={() => handleCopyText(`Subject: ${ai.email_campaign.subject}\n\n${ai.email_campaign.body}\n\nCTA: ${ai.email_campaign.cta}`, 'Email')}
                  className="text-xs font-semibold text-brand-600 dark:text-brand-400 flex items-center gap-1 hover:underline"
                >
                  {copiedKey === 'Email' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />} Copy Email
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Subject Line</span>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">{ai.email_campaign.subject}</p>
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Email Body Copy</span>
                  <pre className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap font-sans bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 mt-1">
                    {ai.email_campaign.body}
                  </pre>
                </div>

                <div className="pt-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Primary Call-to-Action</span>
                  <span className="inline-block px-4 py-2 text-xs font-bold text-white bg-emerald-600 rounded-xl">
                    {ai.email_campaign.cta}
                  </span>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* TAB 3: SEO & LANDING PAGE */}
      {activeTab === 'seo' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">🔍 Meta Tags & Title</h3>
              <div className="space-y-3 text-xs">
                <div>
                  <span className="font-bold text-slate-500 block">SEO Title Tag</span>
                  <p className="text-slate-900 dark:text-white font-medium p-2.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
                    {ai?.seo?.seo_title}
                  </p>
                </div>
                <div>
                  <span className="font-bold text-slate-500 block">Meta Description</span>
                  <p className="text-slate-700 dark:text-slate-300 p-2.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
                    {ai?.seo?.seo_description}
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">🏷️ Target Keywords & Hashtags</h3>
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold text-slate-500 block mb-2">High Intent Keywords</span>
                  <div className="flex flex-wrap gap-1.5">
                    {ai?.seo?.keywords?.map((kw, i) => (
                      <span key={i} className="px-2.5 py-1 text-xs font-medium bg-brand-500/10 text-brand-600 dark:text-brand-400 rounded-lg">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-500 block mb-2">Recommended Hashtags</span>
                  <div className="flex flex-wrap gap-1.5">
                    {ai?.seo?.hashtags?.map((ht, i) => (
                      <span key={i} className="px-2.5 py-1 text-xs font-medium bg-accent-purple/10 text-accent-purple rounded-lg">
                        {ht}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Landing Page Headline */}
          {ai?.landing_page && (
            <Card className="border-l-4 border-l-brand-500">
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">💻 Landing Page Hero Copy</h3>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <h4 className="text-lg font-extrabold text-slate-900 dark:text-white">{ai.landing_page.headline}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{ai.landing_page.description}</p>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* TAB 4: CREATIVE & VISUAL PROMPTS */}
      {activeTab === 'visuals' && (
        <div className="space-y-6">
          <Card className="bg-gradient-to-r from-indigo-950/60 to-purple-950/60 border border-indigo-500/30">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Palette className="w-5 h-5 text-accent-pink" /> AI Image Generation Prompt (Midjourney / DALL-E)
              </h3>
              <button
                onClick={() => handleCopyText(ai?.visuals?.image_prompt || '', 'Image Prompt')}
                className="text-xs font-semibold text-brand-300 hover:text-white flex items-center gap-1"
              >
                {copiedKey === 'Image Prompt' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />} Copy Prompt
              </button>
            </div>
            <p className="text-xs text-slate-200 bg-slate-900/80 p-4 rounded-xl border border-indigo-500/20 font-mono">
              {ai?.visuals?.image_prompt}
            </p>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">🎬 Short-Form Reel / TikTok Ideas</h3>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                {ai?.visuals?.reel_ideas?.map((idea, i) => (
                  <li key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-start gap-2">
                    <span className="font-bold text-brand-500">{i + 1}.</span>
                    <span>{idea}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">📹 30-Sec Promo Video Script</h3>
              <pre className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap font-sans bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                {ai?.visuals?.video_script}
              </pre>
            </Card>
          </div>
        </div>
      )}

      {/* TAB 5: CONTENT CALENDAR & 30-DAY PLAN */}
      {activeTab === 'calendar' && (
        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-brand-500" /> 7-Day Content Schedule
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold uppercase">
                  <tr>
                    <th className="p-3 rounded-l-xl">Day</th>
                    <th className="p-3">Title & Concept</th>
                    <th className="p-3">Platform</th>
                    <th className="p-3">Content Type</th>
                    <th className="p-3 rounded-r-xl">Best Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {ai?.content_calendar?.map((item) => (
                    <tr key={item.day} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                      <td className="p-3 font-bold text-brand-600 dark:text-brand-400">Day {item.day}</td>
                      <td className="p-3 font-medium text-slate-900 dark:text-white">{item.title}</td>
                      <td className="p-3"><Badge variant="slate">{item.platform}</Badge></td>
                      <td className="p-3 text-slate-600 dark:text-slate-400">{item.content_type}</td>
                      <td className="p-3 font-mono text-slate-500">{item.posting_time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* 30-Day Roadmap */}
          <Card>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">🗓️ 30-Day Marketing Roadmap</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {ai?.marketing_plan_30d?.map((wk) => (
                <div key={wk.week} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <Badge variant="brand">Week {wk.week}</Badge>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{wk.focus}</h4>
                  <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400 list-disc list-inside">
                    {wk.key_activities?.map((act, i) => <li key={i}>{act}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* TAB 6: ANALYTICS & BUDGET */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* KPIs */}
            <Card>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-500" /> Estimated Campaign KPIs
              </h3>
              <div className="space-y-3">
                {ai?.estimated_kpis?.map((kpi, i) => (
                  <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div>
                      <span className="text-xs font-bold text-slate-900 dark:text-white block">{kpi.metric}</span>
                      <span className="text-[10px] text-slate-500">{kpi.timeframe}</span>
                    </div>
                    <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
                      {kpi.target}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Posting Times */}
            <Card>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-500" /> Optimal Posting Times
              </h3>
              <div className="space-y-2">
                {ai?.recommended_posting_times && Object.entries(ai.recommended_posting_times).map(([plat, timeVal]) => (
                  <div key={plat} className="flex justify-between items-center p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{plat}</span>
                    <span className="font-mono text-brand-600 dark:text-brand-400 font-bold">{timeVal}</span>
                  </div>
                ))}
              </div>
            </Card>

          </div>

          {/* Budget Breakdown */}
          {ai?.budget_plan && (
            <Card>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-accent-purple" /> Budget Allocation Strategy
              </h3>
              <p className="text-xs text-slate-500 mb-4">{ai.budget_plan.strategy}</p>

              <div className="space-y-4">
                {ai.budget_plan.allocation?.map((item, i) => (
                  <div key={i} className="space-y-1 text-xs">
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-700 dark:text-slate-300">{item.channel}</span>
                      <span className="text-brand-600 dark:text-brand-400 font-mono">{item.percentage}% ({item.estimated_spend})</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-500 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}

    </div>
  );
};
