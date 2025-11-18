'use client';

import { useState, useEffect } from 'react';
import { Settings, Save, Eye, EyeOff } from 'lucide-react';
import { LLMConfig } from '@/types';
import { storage } from '@/lib/storage';

interface LLMConfigProps {
  onConfigChange: (config: LLMConfig) => void;
}

export function LLMConfigComponent({ onConfigChange }: LLMConfigProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [config, setConfig] = useState<LLMConfig>({
    provider: 'claude',
    apiKey: '',
    model: '',
  });

  useEffect(() => {
    const savedConfig = storage.getLLMConfig();
    if (savedConfig) {
      setConfig(savedConfig);
      onConfigChange(savedConfig);
    } else {
      setIsOpen(true);
    }
  }, [onConfigChange]);

  const handleSave = () => {
    if (!config.apiKey) {
      alert('Please enter an API key');
      return;
    }

    storage.saveLLMConfig(config);
    onConfigChange(config);
    setIsOpen(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-800">LLM Configuration</h2>
        </div>
        <div className="text-sm text-gray-500">
          {config.apiKey ? `${config.provider} (configured)` : 'Not configured'}
        </div>
      </button>

      {isOpen && (
        <div className="p-4 border-t border-gray-200 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Provider
            </label>
            <select
              value={config.provider}
              onChange={(e) =>
                setConfig({ ...config, provider: e.target.value as 'claude' | 'openai' })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="claude">Anthropic Claude</option>
              <option value="openai">OpenAI</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              API Key
            </label>
            <div className="relative">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={config.apiKey}
                onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                placeholder={`Enter your ${config.provider === 'claude' ? 'Anthropic' : 'OpenAI'} API key`}
                className="w-full px-4 py-2 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showApiKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Model (Optional)
            </label>
            <input
              type="text"
              value={config.model || ''}
              onChange={(e) => setConfig({ ...config, model: e.target.value })}
              placeholder={
                config.provider === 'claude'
                  ? 'claude-3-5-sonnet-20241022 (default)'
                  : 'gpt-4o (default)'
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            onClick={handleSave}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Configuration
          </button>
        </div>
      )}
    </div>
  );
}
