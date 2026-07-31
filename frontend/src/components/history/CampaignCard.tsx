import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Eye, Trash2, Calendar, Sparkles, Copy, Download } from 'lucide-react';
import { Campaign } from '../../types/campaign';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { exportService } from '../../services/exportService';
import { useToast } from '../../context/ToastContext';

interface CampaignCardProps {
  campaign: Campaign;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}

export const CampaignCard: React.FC<CampaignCardProps> = ({
  campaign,
  onToggleFavorite,
  onDelete
}) => {
  const { showToast } = useToast();
  const ai = campaign.ai_response_json;

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    const success = await exportService.copyToClipboard(exportService.generateMarkdown(campaign));
    if (success) {
      showToast('success', 'Copied!', 'Full campaign markdown copied to clipboard.');
    }
  };

  return (
    <Card className="hover:border-brand-500/50 hover:shadow-glow transition-all duration-200 flex flex-col justify-between group">
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              {campaign.industry} &bull; {campaign.platform}
            </span>
            <Link
              to={`/campaign/${campaign.id}`}
              className="text-base font-extrabold text-slate-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400 transition-colors line-clamp-1"
            >
              {ai?.campaign_name || campaign.product_name}
            </Link>
          </div>

          <button
            onClick={() => onToggleFavorite(campaign.id)}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Star className={`w-5 h-5 ${campaign.is_favorite ? 'text-amber-400 fill-amber-400' : 'text-slate-400'}`} />
          </button>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mb-4">
          {ai?.summary || campaign.campaign_goal}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          <Badge variant="brand">{campaign.platform}</Badge>
          <Badge variant="slate">{campaign.tone}</Badge>
          {campaign.budget && <Badge variant="amber">{campaign.budget}</Badge>}
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <span className="flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" />
          {new Date(campaign.created_at).toLocaleDateString()}
        </span>

        <div className="flex items-center gap-1">
          <button
            onClick={handleCopy}
            className="p-1.5 hover:text-slate-900 dark:hover:text-white transition-colors"
            title="Copy Campaign Text"
          >
            <Copy className="w-4 h-4" />
          </button>

          <button
            onClick={() => exportService.exportMarkdownFile(campaign)}
            className="p-1.5 hover:text-slate-900 dark:hover:text-white transition-colors"
            title="Export Markdown"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={() => onDelete(campaign.id)}
            className="p-1.5 hover:text-rose-500 transition-colors"
            title="Delete Campaign"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          <Link
            to={`/campaign/${campaign.id}`}
            className="p-1.5 text-brand-600 dark:text-brand-400 hover:scale-110 transition-transform font-bold flex items-center gap-1 ml-1"
          >
            <Eye className="w-4 h-4" /> View
          </Link>
        </div>
      </div>
    </Card>
  );
};
