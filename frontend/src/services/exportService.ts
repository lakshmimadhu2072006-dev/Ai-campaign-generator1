import { Campaign } from '../types/campaign';

export const exportService = {
  // 1-Click Clipboard Copy
  copyToClipboard: async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      console.error('Failed to copy text: ', err);
      return false;
    }
  },

  // Generate Markdown string from campaign
  generateMarkdown: (campaign: Campaign): string => {
    const ai = campaign.ai_response_json;
    if (!ai) return '';

    let md = `# Campaign: ${ai.campaign_name || campaign.product_name}\n\n`;
    md += `**Business:** ${campaign.business_name}  \n`;
    md += `**Product:** ${campaign.product_name}  \n`;
    md += `**Industry:** ${campaign.industry}  \n`;
    md += `**Platform:** ${campaign.platform} | **Tone:** ${campaign.tone}  \n`;
    md += `**Created Date:** ${new Date(campaign.created_at).toLocaleDateString()}  \n\n`;

    md += `---\n\n## 📌 Executive Summary\n${ai.summary}\n\n`;
    md += `## 🎯 Unique Selling Proposition\n${ai.unique_selling_proposition}\n\n`;
    md += `## 🧠 Marketing Strategy\n${ai.strategy}\n\n`;

    if (ai.target_persona) {
      md += `### 👤 Target Persona: ${ai.target_persona.name}\n`;
      md += `- **Demographics:** ${ai.target_persona.demographics}\n`;
      md += `- **Pain Points:** ${ai.target_persona.pain_points?.join(', ')}\n`;
      md += `- **Desires:** ${ai.target_persona.desires?.join(', ')}\n\n`;
    }

    md += `---\n\n## 📱 Social Copy & Captions\n\n`;
    if (ai.social_posts) {
      md += `### Instagram\n\`\`\`text\n${ai.social_posts.instagram_caption}\n\`\`\`\n\n`;
      md += `### Facebook\n\`\`\`text\n${ai.social_posts.facebook_caption}\n\`\`\`\n\n`;
      md += `### LinkedIn\n\`\`\`text\n${ai.social_posts.linkedin_post}\n\`\`\`\n\n`;
      md += `### X (Twitter)\n\`\`\`text\n${ai.social_posts.x_post}\n\`\`\`\n\n`;
      md += `### Google Ads\n\`\`\`text\n${ai.social_posts.google_ad_copy}\n\`\`\`\n\n`;
    }

    if (ai.email_campaign) {
      md += `---\n\n## ✉️ Email Campaign\n`;
      md += `**Subject:** ${ai.email_campaign.subject}\n\n`;
      md += `\`\`\`text\n${ai.email_campaign.body}\n\`\`\`\n\n`;
      md += `**CTA:** ${ai.email_campaign.cta}\n\n`;
    }

    if (ai.seo) {
      md += `---\n\n## 🔍 SEO & Web\n`;
      md += `- **SEO Title:** ${ai.seo.seo_title}\n`;
      md += `- **Meta Description:** ${ai.seo.seo_description}\n`;
      md += `- **Keywords:** ${ai.seo.keywords?.join(', ')}\n`;
      md += `- **Hashtags:** ${ai.seo.hashtags?.join(' ')}\n\n`;
    }

    if (ai.content_calendar && ai.content_calendar.length > 0) {
      md += `---\n\n## 📅 7-Day Content Calendar\n`;
      md += `| Day | Title | Platform | Type | Posting Time |\n| --- | --- | --- | --- | --- |\n`;
      ai.content_calendar.forEach(item => {
        md += `| Day ${item.day} | ${item.title} | ${item.platform} | ${item.content_type} | ${item.posting_time} |\n`;
      });
      md += `\n`;
    }

    return md;
  },

  // Export Markdown File (.md)
  exportMarkdownFile: (campaign: Campaign) => {
    const md = exportService.generateMarkdown(campaign);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(campaign.product_name || 'campaign').toLowerCase().replace(/\s+/g, '_')}_campaign.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },

  // Export DOCX (.docx) formatted document
  exportDocxFile: (campaign: Campaign) => {
    const md = exportService.generateMarkdown(campaign);
    // Create formatted HTML blob for Word compatibility
    const htmlContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>${campaign.product_name}</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        h1 { color: #4f46e5; border-bottom: 2px solid #e0e7ff; padding-bottom: 8px; }
        h2 { color: #4338ca; margin-top: 24px; }
        h3 { color: #6366f1; }
        pre { background: #f1f5f9; padding: 12px; border-radius: 6px; font-family: monospace; white-space: pre-wrap; }
        table { border-collapse: collapse; width: 100%; margin-top: 12px; }
        th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
        th { background: #e0e7ff; color: #312e81; }
      </style>
      </head>
      <body>
        ${md
          .replace(/# (.*)/g, 'h1>$1</h1>')
          .replace(/## (.*)/g, '<h2>$1</h2>')
          .replace(/### (.*)/g, '<h3>$1</h3>')
          .replace(/```text\n([\s\S]*?)\n```/g, '<pre>$1</pre>')
          .replace(/\n\n/g, '<br/>')}
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff' + htmlContent], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(campaign.product_name || 'campaign').toLowerCase().replace(/\s+/g, '_')}_campaign.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },

  // Export PDF using print/window view
  exportPdfFile: (elementId: string, campaignName: string) => {
    const element = document.getElementById(elementId);
    if (!element) return;

    // Use window print view formatted specifically for PDF saving
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${campaignName} - PDF Export</title>
        <style>
          body { font-family: 'Inter', system-ui, sans-serif; margin: 40px; color: #1e293b; line-height: 1.5; }
          h1, h2, h3 { color: #4f46e5; }
          .no-print { display: none !important; }
          .border { border: 1px solid #e2e8f0; }
          .p-4 { padding: 1rem; }
          .rounded-xl { border-radius: 0.75rem; }
          .bg-slate-50 { background-color: #f8fafc; }
          table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
          th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
          th { background-color: #f1f5f9; font-weight: 600; }
        </style>
      </head>
      <body>
        ${element.innerHTML}
      </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);
  }
};
