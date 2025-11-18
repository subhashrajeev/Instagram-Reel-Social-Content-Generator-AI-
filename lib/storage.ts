import { ContentDraft, LLMConfig } from '@/types';

const LLM_CONFIG_KEY = 'llm_config';
const DRAFTS_KEY = 'content_drafts';

export const storage = {
  // LLM Configuration
  getLLMConfig(): LLMConfig | null {
    if (typeof window === 'undefined') return null;
    const config = localStorage.getItem(LLM_CONFIG_KEY);
    return config ? JSON.parse(config) : null;
  },

  saveLLMConfig(config: LLMConfig): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(LLM_CONFIG_KEY, JSON.stringify(config));
  },

  clearLLMConfig(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(LLM_CONFIG_KEY);
  },

  // Content Drafts
  getDrafts(): ContentDraft[] {
    if (typeof window === 'undefined') return [];
    const drafts = localStorage.getItem(DRAFTS_KEY);
    return drafts ? JSON.parse(drafts) : [];
  },

  saveDraft(draft: ContentDraft): void {
    if (typeof window === 'undefined') return;
    const drafts = this.getDrafts();
    const existingIndex = drafts.findIndex(d => d.id === draft.id);

    if (existingIndex >= 0) {
      drafts[existingIndex] = { ...draft, updatedAt: new Date().toISOString() };
    } else {
      drafts.push(draft);
    }

    localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
  },

  deleteDraft(id: string): void {
    if (typeof window === 'undefined') return;
    const drafts = this.getDrafts().filter(d => d.id !== id);
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
  },

  getDraftById(id: string): ContentDraft | null {
    const drafts = this.getDrafts();
    return drafts.find(d => d.id === id) || null;
  },
};

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
