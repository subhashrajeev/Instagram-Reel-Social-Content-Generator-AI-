'use client';

import { useState, useEffect } from 'react';
import { Save, Trash2, FolderOpen, Calendar } from 'lucide-react';
import { ContentDraft } from '@/types';
import { storage, generateId } from '@/lib/storage';
import { format } from 'date-fns';

interface DraftManagerProps {
  currentDraft?: ContentDraft;
  onSave?: (draft: ContentDraft) => void;
  onLoad?: (draft: ContentDraft) => void;
}

export function DraftManager({ currentDraft, onSave, onLoad }: DraftManagerProps) {
  const [drafts, setDrafts] = useState<ContentDraft[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [projectName, setProjectName] = useState('');

  useEffect(() => {
    loadDrafts();
  }, []);

  const loadDrafts = () => {
    const savedDrafts = storage.getDrafts();
    setDrafts(savedDrafts);
  };

  const handleSaveDraft = () => {
    if (!currentDraft) {
      alert('No content to save');
      return;
    }

    const name = projectName || `Draft ${format(new Date(), 'MMM d, yyyy HH:mm')}`;
    const draft: ContentDraft = {
      ...currentDraft,
      projectName: name,
      id: currentDraft.id || generateId(),
      updatedAt: new Date().toISOString(),
    };

    storage.saveDraft(draft);
    loadDrafts();
    setProjectName('');
    onSave?.(draft);
    alert('Draft saved successfully!');
  };

  const handleDeleteDraft = (id: string) => {
    if (confirm('Are you sure you want to delete this draft?')) {
      storage.deleteDraft(id);
      loadDrafts();
    }
  };

  const handleLoadDraft = (draft: ContentDraft) => {
    onLoad?.(draft);
    setIsOpen(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Save Section */}
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <Save className="w-5 h-5" />
          Save Draft
        </h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Project name (optional)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleSaveDraft}
            disabled={!currentDraft}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Save
          </button>
        </div>
      </div>

      {/* Load Section */}
      <div className="p-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <div className="flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-700">Saved Drafts</span>
          </div>
          <span className="text-sm text-gray-500">{drafts.length} drafts</span>
        </button>

        {isOpen && (
          <div className="mt-4 space-y-2 max-h-96 overflow-y-auto">
            {drafts.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No saved drafts</p>
            ) : (
              drafts.map((draft) => (
                <div
                  key={draft.id}
                  className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-800 truncate">
                        {draft.projectName}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        Updated: {format(new Date(draft.updatedAt), 'MMM d, yyyy HH:mm')}
                      </p>
                      {draft.scheduledFor && (
                        <p className="text-xs text-blue-600 mt-1 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Scheduled: {format(new Date(draft.scheduledFor), 'MMM d, yyyy HH:mm')}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleLoadDraft(draft)}
                        className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                      >
                        Load
                      </button>
                      <button
                        onClick={() => handleDeleteDraft(draft.id)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
