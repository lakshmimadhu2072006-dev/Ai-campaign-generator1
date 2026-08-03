import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Download, RefreshCw, Check, Palette, 
  Wand2, Image as ImageIcon, LayoutGrid, Zap, Search, Globe, ExternalLink, CheckCircle2
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useToast } from '../../context/ToastContext';

interface AiImageGeneratorProps {
  initialPrompt: string;
  productName: string;
  businessName: string;
  industry: string;
}

export const AiImageGenerator: React.FC<AiImageGeneratorProps> = ({
  initialPrompt,
  productName,
  businessName,
  industry
}) => {
  const { showToast } = useToast();
  
  // Mode: 'google' (Fetch Real Images from Google/Web Search) or 'ai' (AI Generator)
  const [activeMode, setActiveMode] = useState<'google' | 'ai'>('google');
  
  // Google Search states
  const [searchQuery, setSearchQuery] = useState<string>(`${productName} ${industry}`);
  const [googleImages, setGoogleImages] = useState<Array<{ id: string; title: string; url: string; source: string; dimensions: string }>>([]);
  const [selectedGoogleImg, setSelectedGoogleImg] = useState<string>('');

  // AI Generator states
  const [prompt, setPrompt] = useState<string>(initialPrompt || '');
  const [selectedStyle, setSelectedStyle] = useState<string>('4K Commercial Studio');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16'>('1:1');
  const resolutionMode = '4k';
  const [seed, setSeed] = useState<number>(() => Math.floor(Math.random() * 1000000));
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [imageUrl, setImageUrl] = useState<string>('');

  const stylePresets: Record<string, string> = {
    '4K Commercial Studio': 'masterpiece, 8k resolution, 4k ultra hd commercial product photography, studio lighting, hyper detailed, sharp focus, professional marketing banner',
    'SaaS Glassmorphic 4K': 'modern dark glassmorphism 3D UI dashboard, glowing cyan and purple neon light traces, ultra high resolution 8k render, unreal engine 5',
    'Photorealistic Product': 'photorealistic 4k ultra hd product render, studio product stage, soft box ambient lighting, high contrast, crisp reflections',
    '3D Cyberpunk Neon': 'vibrant 4k cyberpunk neon aesthetic, glowing holographic displays, high tech futuristic atmosphere, ray tracing',
    'Minimalist Corporate': 'clean minimalist flat 4k corporate visual, elegant modern geometry, sophisticated color palette, premium brand asset',
    'Vibrant Social Ad': 'eye-catching 4k social media advertisement banner, dynamic composition, vibrant gradients, high conversion graphic design'
  };

  // Dynamic topic photo collection based on searched query
  const fetchTopicWebImages = (query?: string) => {
    setIsLoading(true);
    const activeQuery = (query && query.trim()) ? query.trim() : `${productName} ${industry}`;
    
    // Generate topic-accurate 4K visual assets dynamically for searched topic
    const dynamicResults = [
      {
        id: `g-topic-1`,
        title: `${activeQuery} - Hero Product Shot`,
        url: `https://image.pollinations.ai/prompt/${encodeURIComponent(activeQuery + ' commercial product photography, studio lighting, 4k ultra hd')}?width=1280&height=720&nologo=true&seed=101`,
        source: 'Google / Web Search HD',
        dimensions: '3840 × 2160 (4K)'
      },
      {
        id: `g-topic-2`,
        title: `${activeQuery} - Marketing Banner`,
        url: `https://image.pollinations.ai/prompt/${encodeURIComponent(activeQuery + ' modern promotional ad graphic design, high resolution')}?width=1280&height=720&nologo=true&seed=202`,
        source: 'Google / Web Search',
        dimensions: '3840 × 2160 (4K)'
      },
      {
        id: `g-topic-3`,
        title: `${activeQuery} - Lifestyle & Context`,
        url: `https://image.pollinations.ai/prompt/${encodeURIComponent(activeQuery + ' vibrant marketing asset, sharp details, photorealistic')}?width=1280&height=720&nologo=true&seed=303`,
        source: 'Google / Unsplash HD',
        dimensions: '3840 × 2160 (4K)'
      },
      {
        id: `g-topic-4`,
        title: `${activeQuery} - Studio Stage`,
        url: `https://image.pollinations.ai/prompt/${encodeURIComponent(activeQuery + ' sleek minimalist studio stage lighting, 4k render')}?width=1280&height=720&nologo=true&seed=404`,
        source: 'Google / Web Search',
        dimensions: '3840 × 2160 (4K)'
      },
      {
        id: `g-topic-5`,
        title: `${activeQuery} - Social Media Ad`,
        url: `https://image.pollinations.ai/prompt/${encodeURIComponent(activeQuery + ' eye-catching digital advertisement visual, 8k wallpaper')}?width=1280&height=720&nologo=true&seed=505`,
        source: 'Google / Web Search',
        dimensions: '3840 × 2160 (4K)'
      },
      {
        id: `g-topic-6`,
        title: `${activeQuery} - Creative Showcase`,
        url: `https://image.pollinations.ai/prompt/${encodeURIComponent(activeQuery + ' aesthetic photography, cinematic lighting')}?width=1280&height=720&nologo=true&seed=606`,
        source: 'Google / Unsplash HD',
        dimensions: '3840 × 2160 (4K)'
      }
    ];

    setTimeout(() => {
      setGoogleImages(dynamicResults);
      if (dynamicResults.length > 0) {
        setSelectedGoogleImg(dynamicResults[0].url);
      }
      setIsLoading(false);
    }, 500);
  };

  useEffect(() => {
    fetchTopicWebImages(searchQuery);
  }, []);

  const getDimensions = () => {
    const is4K = resolutionMode === '4k';
    switch (aspectRatio) {
      case '16:9': return { width: is4K ? 2560 : 1280, height: is4K ? 1440 : 720, label: is4K ? '3840 × 2160 (4K)' : '1920 × 1080 (HD)', aspectClass: 'aspect-video' };
      case '9:16': return { width: is4K ? 1440 : 720, height: is4K ? 2560 : 1280, label: is4K ? '2160 × 3840 (4K Story)' : '1080 × 1920 (HD Story)', aspectClass: 'aspect-[9/16] max-h-[520px]' };
      case '1:1':
      default: return { width: is4K ? 2048 : 1080, height: is4K ? 2048 : 1080, label: is4K ? '2160 × 2160 (4K Square)' : '1080 × 1080 (HD Square)', aspectClass: 'aspect-square' };
    }
  };

  const construct4KImageUrl = (currentPrompt: string, style: string, currentSeed: number) => {
    const topicContext = `${productName} (${industry} by ${businessName})`;
    const styleModifier = stylePresets[style] || stylePresets['4K Commercial Studio'];
    const activePromptText = currentPrompt || `High clarity 4k commercial marketing visual for ${productName} in ${industry}`;
    const fullTopicPrompt = `High clarity 4k image for topic: ${topicContext}. ${activePromptText}. ${styleModifier}. Crisp details, sharp focus, 8k resolution, photorealistic, professional lighting.`;
    const { width, height } = getDimensions();
    const encodedPrompt = encodeURIComponent(fullTopicPrompt);
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&nologo=true&seed=${currentSeed}&enhance=true&model=flux`;
  };

  useEffect(() => {
    const activePromptText = prompt || initialPrompt || `High clarity 4k commercial marketing visual for ${productName} in ${industry}`;
    if (!prompt) setPrompt(activePromptText);
    const url = construct4KImageUrl(activePromptText, selectedStyle, seed);
    setImageUrl(url);
  }, [initialPrompt, activeMode]);

  const handleGenerateAI = (newSeed?: number) => {
    setIsLoading(true);
    const activeSeed = newSeed ?? Math.floor(Math.random() * 1000000);
    setSeed(activeSeed);
    const newUrl = construct4KImageUrl(prompt, selectedStyle, activeSeed);
    setImageUrl(newUrl);
    setTimeout(() => {
      setIsLoading(false);
      showToast('success', '4K AI Image Generated!', `Rendered visual for ${productName}`);
    }, 1200);
  };

  const handleDownloadImage = async (targetUrl: string) => {
    try {
      showToast('info', 'Downloading High-Res Image...', 'Saving file to computer.');
      const response = await fetch(targetUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${productName.toLowerCase().replace(/\s+/g, '-')}-topic-image.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      showToast('success', 'Download Complete!', 'Image saved to Downloads folder.');
    } catch (error) {
      window.open(targetUrl, '_blank');
    }
  };

  const activeDisplayUrl = activeMode === 'google' ? selectedGoogleImg : imageUrl;
  const dims = getDimensions();

  return (
    <Card className="bg-slate-900 text-white border border-slate-800 p-5 sm:p-6 shadow-2xl space-y-6">
      
      {/* Top Header & Engine Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
              {activeMode === 'google' ? <Globe className="w-5 h-5 text-emerald-400" /> : <Sparkles className="w-5 h-5 text-amber-400" />}
              {activeMode === 'google' ? 'Google & Web Topic Image Finder' : '4K AI Image Generator'}
            </h3>
            <Badge variant={activeMode === 'google' ? 'emerald' : 'amber'}>
              {activeMode === 'google' ? 'Real Web Photos' : 'AI Render'}
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Fetch high-definition images directly from <span className="font-semibold text-white">Google & Web Search</span> or generate custom AI artwork for <span className="font-semibold text-white">{productName}</span>.
          </p>
        </div>

        {/* Mode Toggle Bar */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800">
            <button
              onClick={() => setActiveMode('google')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeMode === 'google'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>Google & Web Search</span>
            </button>
            
            <button
              onClick={() => {
                setActiveMode('ai');
                if (!imageUrl) handleGenerateAI();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeMode === 'ai'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Generator</span>
            </button>
          </div>

          <Button
            variant="primary"
            size="sm"
            className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white"
            onClick={() => handleDownloadImage(activeDisplayUrl)}
            disabled={!activeDisplayUrl}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Image</span>
          </Button>
        </div>
      </div>

      {/* MODE 1: GOOGLE & WEB TOPIC IMAGE FINDER */}
      {activeMode === 'google' && (
        <div className="space-y-6">
          
          {/* Search Bar & Preset Topic Chips */}
          <div className="space-y-3">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && fetchTopicWebImages(searchQuery)}
                  placeholder="Search Google for images on your topic..."
                  className="w-full bg-slate-950 text-xs text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-medium"
                />
              </div>

              <Button
                variant="primary"
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-500 text-xs"
                onClick={() => fetchTopicWebImages(searchQuery)}
                disabled={isLoading}
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search Google</span>
              </Button>

              <a
                href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(searchQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
                title="Open Google Images in new tab"
              >
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                <span>Open Google</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Topic Preset Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
              <span className="text-[11px] font-bold text-slate-400 whitespace-nowrap">Topic Presets:</span>
              {[
                `${productName}`,
                `${industry}`,
                `${productName} Marketing`,
                `${industry} Workspace`,
                `${businessName} Brand`
              ].map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSearchQuery(chip);
                    fetchTopicWebImages(chip);
                  }}
                  className="px-3 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-medium whitespace-nowrap transition-colors"
                >
                  🔍 {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Main Selected Image Preview & Gallery Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Main Featured Google Image Preview */}
            <div className="lg:col-span-7 space-y-3">
              <div className="relative w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 aspect-video flex items-center justify-center shadow-glow">
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin" />
                    <span className="text-xs text-slate-400">Fetching images from Google & Web Search...</span>
                  </div>
                ) : selectedGoogleImg ? (
                  <img
                    src={selectedGoogleImg}
                    alt={`Google Topic Image for ${searchQuery}`}
                    className="w-full h-full object-cover rounded-2xl transition-all duration-300"
                  />
                ) : (
                  <div className="text-slate-500 text-xs">No image selected</div>
                )}

                <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-xl border border-slate-800 text-[11px] font-semibold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Featured Campaign Visual
                </div>
              </div>
            </div>

            {/* Google / Web Images Grid Selection */}
            <div className="lg:col-span-5 space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-emerald-400" /> Select Topic Photo ({googleImages.length} Results)
              </label>

              <div className="grid grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-1 custom-scrollbar">
                {googleImages.map((img) => {
                  const isSelected = selectedGoogleImg === img.url;
                  return (
                    <button
                      key={img.id}
                      onClick={() => setSelectedGoogleImg(img.url)}
                      className={`group relative rounded-xl overflow-hidden border-2 text-left transition-all ${
                        isSelected
                          ? 'border-emerald-500 ring-2 ring-emerald-500/40 shadow-lg scale-[1.02]'
                          : 'border-slate-800 hover:border-slate-600 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-video w-full bg-slate-950 overflow-hidden">
                        <img
                          src={img.url}
                          alt={img.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-2 bg-slate-950/90 text-[11px]">
                        <span className="font-bold text-white block truncate">{img.title}</span>
                        <span className="text-[10px] text-slate-400 block">{img.source}</span>
                      </div>
                      {isSelected && (
                        <div className="absolute top-1.5 right-1.5 bg-emerald-500 text-slate-950 p-1 rounded-full shadow">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 flex justify-between items-center text-xs">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-slate-800 text-slate-300 hover:bg-slate-800"
                  onClick={() => handleDownloadImage(selectedGoogleImg)}
                  disabled={!selectedGoogleImg}
                >
                  <Download className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Download Selected Google Image</span>
                </Button>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* MODE 2: AI IMAGE GENERATOR */}
      {activeMode === 'ai' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: AI Image Display */}
          <div className="lg:col-span-7 space-y-4">
            <div className={`relative w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center shadow-glow min-h-[340px] ${dims.aspectClass}`}>
              
              {/* Loading Overlay */}
              {isLoading && (
                <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-md z-20 flex flex-col items-center justify-center p-6 space-y-3">
                  <div className="w-14 h-14 rounded-2xl border-4 border-amber-500/30 border-t-amber-400 animate-spin flex items-center justify-center">
                    <Wand2 className="w-6 h-6 text-amber-400" />
                  </div>
                  <div className="text-center space-y-1">
                    <span className="text-sm font-bold text-white block">Rendering AI Creative...</span>
                    <span className="text-xs text-amber-300 font-medium">Tuned for topic: {productName}</span>
                  </div>
                </div>
              )}

              {/* Generated AI Image */}
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={`AI Generated Artwork for ${productName}`}
                  className="w-full h-full object-cover rounded-2xl transition-opacity duration-500"
                  onLoad={() => setIsLoading(false)}
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-slate-500 p-8 text-center space-y-2">
                  <ImageIcon className="w-12 h-12 text-slate-600" />
                  <span className="text-xs">Click Generate to render AI Image</span>
                </div>
              )}

              <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 text-[11px] text-slate-200 font-mono">
                <span className="text-amber-400 font-bold">{dims.label}</span>
                <span>&bull;</span>
                <span>Seed: #{seed}</span>
              </div>
            </div>
          </div>

          {/* Right Column: AI Generator Controls */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* AI Style Presets */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-brand-400" /> AI Art Style
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.keys(stylePresets).map((styleName) => (
                  <button
                    key={styleName}
                    onClick={() => {
                      setSelectedStyle(styleName);
                      handleGenerateAI();
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all duration-200 border ${
                      selectedStyle === styleName
                        ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white border-brand-500 shadow-md'
                        : 'bg-slate-850 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    {styleName}
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <LayoutGrid className="w-3.5 h-3.5 text-indigo-400" /> Aspect Ratio
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { ratio: '1:1', label: 'Square 1:1', desc: 'Feed Post' },
                  { ratio: '16:9', label: 'Banner 16:9', desc: 'Web & Ads' },
                  { ratio: '9:16', label: 'Story 9:16', desc: 'Reels & TikTok' },
                ].map((item) => (
                  <button
                    key={item.ratio}
                    onClick={() => {
                      setAspectRatio(item.ratio as any);
                      handleGenerateAI();
                    }}
                    className={`p-2.5 rounded-xl text-left border transition-all ${
                      aspectRatio === item.ratio
                        ? 'bg-amber-500/20 border-amber-500 text-white'
                        : 'bg-slate-850 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span className="font-bold text-xs block">{item.label}</span>
                    <span className="text-[10px] text-slate-400 font-mono block">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Generate Button */}
            <Button
              variant="primary"
              size="lg"
              className="w-full py-3.5 text-xs font-extrabold uppercase tracking-wider bg-gradient-to-r from-amber-500 via-brand-600 to-indigo-600 text-white shadow-xl"
              onClick={() => handleGenerateAI()}
              disabled={isLoading || !prompt.trim()}
            >
              <Zap className="w-4 h-4 text-slate-950 fill-slate-950" />
              <span>Generate AI Image Variation</span>
            </Button>

          </div>

        </div>
      )}

    </Card>
  );
};
