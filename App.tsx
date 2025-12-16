import React, { useState, useEffect } from 'react';
import { PROMPT_TEMPLATES, ASPECT_RATIOS } from './constants';
import { PromptTemplate, AspectRatio } from './types';
import { generateImage } from './services/geminiService';
import { TemplateCard } from './components/TemplateCard';
import { Icon } from './components/Icon';

const App: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate>(PROMPT_TEMPLATES[0]);
  const [promptText, setPromptText] = useState<string>(PROMPT_TEMPLATES[0].template);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(PROMPT_TEMPLATES[0].defaultAspectRatio);
  const [isHD, setIsHD] = useState<boolean>(false);
  
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Update prompt when template changes, but only if user hasn't heavily modified it?
  // Strategy: Just overwrite for now to make "switching" easy, as is standard in prompt libraries.
  const handleTemplateSelect = (template: PromptTemplate) => {
    setSelectedTemplate(template);
    setPromptText(template.template);
    setAspectRatio(template.defaultAspectRatio);
  };

  const handleGenerate = async () => {
    if (!promptText.trim()) return;

    setIsGenerating(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imageUrl = await generateImage(promptText, aspectRatio, isHD);
      setGeneratedImage(imageUrl);
    } catch (err: any) {
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `gemini-art-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-blue-500/30">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Icon name="Wand2" className="text-white" size={18} />
            </div>
            <h1 className="font-bold text-xl tracking-tight">Gemini Art Studio</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <div className={`text-sm font-medium transition-colors ${isHD ? 'text-indigo-400' : 'text-zinc-400'}`}>HD Quality</div>
                <div className="text-[10px] text-zinc-600">Requires Paid Key</div>
              </div>
              <div 
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${isHD ? 'bg-indigo-600' : 'bg-zinc-800'}`}
                onClick={() => setIsHD(!isHD)}
              >
                <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${isHD ? 'translate-x-6' : 'translate-x-0'}`} />
              </div>
            </label>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar - Style Selection */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Icon name="LayoutTemplate" size={20} className="text-zinc-500" />
                Select Style
              </h2>
              <div className="space-y-3 max-h-[calc(100vh-250px)] overflow-y-auto pr-2 custom-scrollbar">
                {PROMPT_TEMPLATES.map((template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    isSelected={selectedTemplate.id === template.id}
                    onSelect={handleTemplateSelect}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Content - Input & Output */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Prompt Editor */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Icon name="Settings2" size={20} className="text-zinc-500" />
                  Configuration
                </h2>
                
                {/* Aspect Ratio Selector */}
                <div className="flex items-center gap-2 bg-zinc-900 p-1 rounded-lg border border-zinc-800">
                  {ASPECT_RATIOS.map((ratio) => (
                    <button
                      key={ratio}
                      onClick={() => setAspectRatio(ratio)}
                      className={`
                        px-3 py-1.5 rounded-md text-xs font-medium transition-all
                        ${aspectRatio === ratio 
                          ? 'bg-zinc-700 text-white shadow-sm' 
                          : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800'}
                      `}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative group">
                <textarea
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  className="w-full h-32 bg-black/40 border border-zinc-700 rounded-xl p-4 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all resize-none font-mono text-sm leading-relaxed"
                  placeholder="Enter your prompt description here..."
                />
                <div className="absolute bottom-3 right-3 text-xs text-zinc-600 pointer-events-none">
                  {promptText.length} chars
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || !promptText.trim()}
                  className={`
                    px-8 py-3 rounded-xl font-medium text-white shadow-lg flex items-center gap-2 transition-all duration-300
                    ${isGenerating 
                      ? 'bg-zinc-700 cursor-not-allowed opacity-75' 
                      : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/25 active:scale-95'}
                  `}
                >
                  {isGenerating ? (
                    <>
                      <Icon name="RefreshCw" className="animate-spin" size={20} />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Icon name="Wand2" size={20} />
                      Generate Artwork
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-900/20 border border-red-900/50 text-red-400 p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <p>{error}</p>
              </div>
            )}

            {/* Result Area */}
            <div className={`
              relative min-h-[400px] rounded-2xl border-2 border-dashed transition-all duration-500 flex items-center justify-center overflow-hidden
              ${generatedImage ? 'border-zinc-800 bg-black' : 'border-zinc-800/50 bg-zinc-900/20'}
            `}>
              {!generatedImage && !isGenerating && (
                <div className="text-center text-zinc-500">
                  <div className="w-16 h-16 rounded-2xl bg-zinc-800/50 flex items-center justify-center mx-auto mb-4 border border-zinc-800">
                    <Icon name="Image" size={32} className="opacity-50" />
                  </div>
                  <p className="font-medium">Ready to create</p>
                  <p className="text-sm opacity-60 mt-1">Select a style and hit generate</p>
                </div>
              )}

              {isGenerating && (
                <div className="absolute inset-0 z-10 bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center text-zinc-300">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon name="Wand2" size={20} className="text-blue-500" />
                    </div>
                  </div>
                  <p className="mt-4 font-medium animate-pulse">Dreaming up your image...</p>
                </div>
              )}

              {generatedImage && (
                <div className="relative w-full h-full group">
                  <img 
                    src={generatedImage} 
                    alt="Generated Art" 
                    className="w-full h-auto object-contain max-h-[70vh] shadow-2xl"
                  />
                  
                  {/* Image Actions Overlay */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button 
                      onClick={handleDownload}
                      className="p-2 bg-black/60 hover:bg-black/80 backdrop-blur-md rounded-lg text-white border border-white/10 transition-colors"
                      title="Download"
                    >
                      <Icon name="Download" size={20} />
                    </button>
                  </div>
                  
                  {/* Prompt overlay info */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 pt-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-sm text-zinc-300 line-clamp-2 font-medium">
                      {promptText}
                    </p>
                  </div>
                </div>
              )}
            </div>
            
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
