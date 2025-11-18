'use client';

import { useState, useCallback } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { LLMConfigComponent } from '@/components/LLMConfig';
import { ImageUpload } from '@/components/ImageUpload';
import { ContentEditor } from '@/components/ContentEditor';
import { Storyboard } from '@/components/Storyboard';
import { DraftManager } from '@/components/DraftManager';
import { SchedulePost } from '@/components/SchedulePost';
import { LLMConfig, GeneratedContent, ContentDraft } from '@/types';
import { generateId } from '@/lib/storage';

export default function Home() {
  const [llmConfig, setLLMConfig] = useState<LLMConfig | null>(null);
  const [imageBase64, setImageBase64] = useState<string>('');
  const [projectDescription, setProjectDescription] = useState('');
  const [style, setStyle] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string>('');
  const [currentDraft, setCurrentDraft] = useState<ContentDraft | null>(null);

  const handleImageUpload = useCallback((base64: string) => {
    setImageBase64(base64);
    setError('');
  }, []);

  const handleImageRemove = useCallback(() => {
    setImageBase64('');
  }, []);

  const handleGenerate = async () => {
    if (!llmConfig) {
      setError('Please configure your LLM API key first');
      return;
    }

    if (!projectDescription) {
      setError('Please provide a project description');
      return;
    }

    setIsGenerating(true);
    setError('');

    try {
      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          llmConfig,
          imageBase64: imageBase64 || undefined,
          projectDescription,
          style: style || undefined,
          targetAudience: targetAudience || undefined,
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to generate content');
      }

      setGeneratedContent(data.content);

      // Create a draft with the generated content
      const draft: ContentDraft = {
        id: generateId(),
        projectName: projectDescription.substring(0, 50),
        imageUrl: imageBase64,
        content: data.content,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setCurrentDraft(draft);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLoadDraft = useCallback((draft: ContentDraft) => {
    setProjectDescription(draft.projectName);
    setImageBase64(draft.imageUrl || '');
    setGeneratedContent(draft.content);
    setCurrentDraft(draft);
  }, []);

  const handleSchedule = useCallback((dateTime: string) => {
    if (currentDraft) {
      setCurrentDraft({
        ...currentDraft,
        scheduledFor: dateTime,
      });
    }
  }, [currentDraft]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                AI Content Generator
              </h1>
              <p className="text-gray-600 mt-1">
                Create stunning social media content for interior design projects
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Configuration & Input */}
          <div className="lg:col-span-1 space-y-6">
            {/* LLM Configuration */}
            <LLMConfigComponent onConfigChange={setLLMConfig} />

            {/* Image Upload */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Project Image
              </h2>
              <ImageUpload
                onImageUpload={handleImageUpload}
                currentImage={imageBase64}
                onRemove={handleImageRemove}
              />
            </div>

            {/* Project Details */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Project Details
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Description *
                  </label>
                  <textarea
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder="Describe your interior design project in detail..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-32"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Design Style (Optional)
                  </label>
                  <input
                    type="text"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    placeholder="e.g., Modern, Minimalist, Scandinavian..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Audience (Optional)
                  </label>
                  <input
                    type="text"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    placeholder="e.g., Young professionals, Families..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                )}

                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || !llmConfig || !projectDescription}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 font-medium shadow-lg hover:shadow-xl"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Generating Content...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Generate Content
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Draft Manager */}
            {generatedContent && (
              <DraftManager
                currentDraft={currentDraft || undefined}
                onLoad={handleLoadDraft}
              />
            )}
          </div>

          {/* Right Column - Generated Content */}
          <div className="lg:col-span-2 space-y-6">
            {generatedContent ? (
              <>
                {/* Content Editor */}
                <ContentEditor content={generatedContent} />

                {/* Storyboard */}
                <Storyboard frames={generatedContent.storyboard} />

                {/* Schedule Post */}
                <SchedulePost onSchedule={handleSchedule} />
              </>
            ) : (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <div className="max-w-md mx-auto">
                  <div className="p-4 bg-gray-100 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Ready to Create Amazing Content?
                  </h3>
                  <p className="text-gray-600">
                    Configure your LLM API, add project details, and click Generate to
                    create professional social media content for your interior design
                    projects.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            AI-Powered Social Content Generator for Interior Design | Built with Next.js,
            TypeScript, and TailwindCSS
          </p>
        </div>
      </footer>
    </div>
  );
}
