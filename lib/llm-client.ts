import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import { LLMConfig } from '@/types';

export class LLMClient {
  private config: LLMConfig;
  private anthropic?: Anthropic;
  private openai?: OpenAI;

  constructor(config: LLMConfig) {
    this.config = config;

    if (config.provider === 'claude') {
      this.anthropic = new Anthropic({
        apiKey: config.apiKey,
      });
    } else if (config.provider === 'openai') {
      this.openai = new OpenAI({
        apiKey: config.apiKey,
      });
    }
  }

  async generateContent(prompt: string, imageBase64?: string): Promise<string> {
    try {
      if (this.config.provider === 'claude') {
        return await this.generateWithClaude(prompt, imageBase64);
      } else {
        return await this.generateWithOpenAI(prompt, imageBase64);
      }
    } catch (error) {
      console.error('LLM Generation Error:', error);
      throw new Error(`Failed to generate content: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private async generateWithClaude(prompt: string, imageBase64?: string): Promise<string> {
    if (!this.anthropic) {
      throw new Error('Anthropic client not initialized');
    }

    const model = this.config.model || 'claude-3-5-sonnet-20241022';

    const content: Anthropic.MessageParam['content'] = imageBase64
      ? [
          {
            type: 'image',
            source: {
              type: 'base64',
              media_type: 'image/jpeg',
              data: imageBase64,
            },
          },
          {
            type: 'text',
            text: prompt,
          },
        ]
      : prompt;

    const message = await this.anthropic.messages.create({
      model,
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content,
        },
      ],
    });

    const textContent = message.content.find(block => block.type === 'text');
    if (!textContent || textContent.type !== 'text') {
      throw new Error('No text content in response');
    }

    return textContent.text;
  }

  private async generateWithOpenAI(prompt: string, imageBase64?: string): Promise<string> {
    if (!this.openai) {
      throw new Error('OpenAI client not initialized');
    }

    const model = this.config.model || 'gpt-4o';

    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = imageBase64
      ? [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${imageBase64}`,
                },
              },
              {
                type: 'text',
                text: prompt,
              },
            ],
          },
        ]
      : [
          {
            role: 'user',
            content: prompt,
          },
        ];

    const completion = await this.openai.chat.completions.create({
      model,
      messages,
      max_tokens: 4096,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content in response');
    }

    return content;
  }
}

export function parseJSONResponse(response: string): any {
  // Try to extract JSON from markdown code blocks
  const jsonMatch = response.match(/```(?:json)?\n?([\s\S]*?)\n?```/);
  const jsonString = jsonMatch ? jsonMatch[1] : response;

  try {
    return JSON.parse(jsonString.trim());
  } catch (error) {
    // If parsing fails, try to find JSON object or array in the text
    const objectMatch = jsonString.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
    if (objectMatch) {
      return JSON.parse(objectMatch[0]);
    }
    throw new Error('Failed to parse JSON response');
  }
}
