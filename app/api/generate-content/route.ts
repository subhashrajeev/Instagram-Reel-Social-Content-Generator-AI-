import { NextRequest, NextResponse } from 'next/server';
import { LLMClient, parseJSONResponse } from '@/lib/llm-client';
import { DEFAULT_PROMPT_TEMPLATES, fillTemplate } from '@/lib/prompt-templates';
import { GenerateContentRequest, GenerateContentResponse, GeneratedContent, LLMConfig } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: GenerateContentRequest & { llmConfig: LLMConfig } = await request.json();

    const { imageBase64, projectDescription, style, targetAudience, customPrompts, llmConfig } = body;

    if (!llmConfig || !llmConfig.apiKey) {
      return NextResponse.json(
        { success: false, error: 'LLM configuration is required' },
        { status: 400 }
      );
    }

    if (!projectDescription) {
      return NextResponse.json(
        { success: false, error: 'Project description is required' },
        { status: 400 }
      );
    }

    const client = new LLMClient(llmConfig);
    const templates = { ...DEFAULT_PROMPT_TEMPLATES, ...customPrompts };

    const params = {
      description: projectDescription,
      style: style || 'Modern and elegant',
      audience: targetAudience || 'Home enthusiasts and design lovers',
    };

    // Generate all content in parallel
    const [captionsRaw, hashtagsRaw, reelScriptRaw, thumbnailTextRaw, storyboardRaw] = await Promise.all([
      client.generateContent(fillTemplate(templates.captions, params), imageBase64),
      client.generateContent(fillTemplate(templates.hashtags, params), imageBase64),
      client.generateContent(fillTemplate(templates.reelScript, params), imageBase64),
      client.generateContent(fillTemplate(templates.thumbnailText, params), imageBase64),
      client.generateContent(fillTemplate(templates.storyboard, params), imageBase64),
    ]);

    // Parse responses
    const captions = parseJSONResponse(captionsRaw);
    const hashtags = parseJSONResponse(hashtagsRaw);
    const reelScript = parseJSONResponse(reelScriptRaw);
    const thumbnailText = parseJSONResponse(thumbnailTextRaw);
    const storyboard = parseJSONResponse(storyboardRaw);

    const content: GeneratedContent = {
      captions: Array.isArray(captions) ? captions : [captions],
      hashtags: Array.isArray(hashtags) ? hashtags : [hashtags],
      reelScript: {
        duration: reelScript.duration || '30-45s',
        scenes: reelScript.scenes || [],
        fullScript: reelScript.fullScript || '',
      },
      thumbnailText: Array.isArray(thumbnailText) ? thumbnailText : [thumbnailText],
      storyboard: Array.isArray(storyboard) ? storyboard : [storyboard],
    };

    const response: GenerateContentResponse = {
      success: true,
      content,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Content generation error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate content',
      },
      { status: 500 }
    );
  }
}
