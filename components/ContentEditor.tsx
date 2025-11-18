'use client';

import { useState } from 'react';
import { Copy, Download, Check } from 'lucide-react';
import { GeneratedContent } from '@/types';
import { copyToClipboard, downloadAsText, downloadAsJSON } from '@/lib/image-utils';

interface ContentEditorProps {
  content: GeneratedContent;
}

export function ContentEditor({ content }: ContentEditorProps) {
  const [selectedCaption, setSelectedCaption] = useState(0);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = async (text: string, id: string) => {
    await copyToClipboard(text);
    setCopiedItem(id);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const handleDownloadCaption = () => {
    const caption = content.captions[selectedCaption];
    const hashtags = content.hashtags.join(' ');
    const fullText = `${caption}\n\n${hashtags}`;
    downloadAsText(fullText, 'instagram-caption.txt');
  };

  const handleDownloadScript = () => {
    downloadAsText(content.reelScript.fullScript, 'reel-script.txt');
  };

  const handleDownloadAll = () => {
    downloadAsJSON(content, 'content-package.json');
  };

  return (
    <div className="space-y-6">
      {/* Caption Editor */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Instagram Captions</h3>
          <button
            onClick={handleDownloadCaption}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {content.captions.map((_, index) => (
              <button
                key={index}
                onClick={() => setSelectedCaption(index)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  selectedCaption === index
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Variant {index + 1}
              </button>
            ))}
          </div>

          <div className="relative">
            <textarea
              value={content.captions[selectedCaption]}
              readOnly
              className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 resize-none h-32"
            />
            <button
              onClick={() =>
                handleCopy(content.captions[selectedCaption], `caption-${selectedCaption}`)
              }
              className="absolute top-2 right-2 p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {copiedItem === `caption-${selectedCaption}` ? (
                <Check className="w-4 h-4 text-green-600" />
              ) : (
                <Copy className="w-4 h-4 text-gray-600" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Hashtags */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Hashtags ({content.hashtags.length})</h3>
          <button
            onClick={() => handleCopy(content.hashtags.join(' '), 'hashtags')}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            {copiedItem === 'hashtags' ? (
              <>
                <Check className="w-4 h-4 text-green-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy All
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {content.hashtags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Reel Script */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Reel Script</h3>
          <div className="flex gap-2">
            <button
              onClick={() => handleCopy(content.reelScript.fullScript, 'script')}
              className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              {copiedItem === 'script' ? (
                <>
                  <Check className="w-4 h-4 text-green-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </button>
            <button
              onClick={handleDownloadScript}
              className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span className="font-medium">Duration: {content.reelScript.duration}</span>
            <span>Scenes: {content.reelScript.scenes.length}</span>
          </div>

          <div className="space-y-3">
            {content.reelScript.scenes.map((scene, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-sm font-semibold text-blue-600">
                    {scene.timestamp}
                  </span>
                  <span className="text-xs text-gray-500">{scene.duration}</span>
                </div>
                <p className="text-sm text-gray-700 mb-2">{scene.description}</p>
                {scene.voiceOver && (
                  <p className="text-sm text-gray-600 italic">
                    Voice: &quot;{scene.voiceOver}&quot;
                  </p>
                )}
                {scene.visuals && (
                  <p className="text-xs text-gray-500 mt-2">📹 {scene.visuals}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Thumbnail Text */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Thumbnail Text Options</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {content.thumbnailText.map((text, index) => (
            <div
              key={index}
              className="relative p-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg text-white text-center"
            >
              <p className="text-xl font-bold">{text}</p>
              <button
                onClick={() => handleCopy(text, `thumbnail-${index}`)}
                className="absolute top-2 right-2 p-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-colors"
              >
                {copiedItem === `thumbnail-${index}` ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Download All */}
      <div className="flex justify-center">
        <button
          onClick={handleDownloadAll}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 font-medium"
        >
          <Download className="w-5 h-5" />
          Download Complete Package (JSON)
        </button>
      </div>
    </div>
  );
}
