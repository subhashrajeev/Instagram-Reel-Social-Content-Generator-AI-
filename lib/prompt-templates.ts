import { PromptTemplates } from '@/types';

export const DEFAULT_PROMPT_TEMPLATES: PromptTemplates = {
  captions: `You are an expert social media content creator specializing in interior design.
Generate 5 engaging Instagram caption variants for the following interior design project.

Project Description: {description}
Style: {style}
Target Audience: {audience}

Requirements:
- Each caption should be unique and compelling
- Include a mix of storytelling, educational, and promotional tones
- Keep captions between 100-200 characters for optimal engagement
- Use emojis strategically but don't overdo it
- Make them authentic and relatable
- Focus on the design elements, ambiance, and lifestyle appeal

Return ONLY a JSON array of 5 caption strings, no additional text.
Example format: ["caption 1", "caption 2", "caption 3", "caption 4", "caption 5"]`,

  hashtags: `You are a social media strategist specializing in interior design marketing.
Generate 20 highly relevant and trending hashtags for the following interior design project.

Project Description: {description}
Style: {style}
Target Audience: {audience}

Requirements:
- Include a mix of popular (1M+ posts), medium (100K-1M posts), and niche (10K-100K posts) hashtags
- Focus on interior design, home decor, and lifestyle categories
- Include style-specific hashtags (e.g., #ModernInterior, #MinimalistHome)
- Add location-based hashtags if relevant
- Include trending design hashtags
- Make them searchable and community-focused

Return ONLY a JSON array of 20 hashtag strings (including the # symbol), no additional text.
Example format: ["#InteriorDesign", "#HomeDecor", ...]`,

  reelScript: `You are a viral Instagram Reels content creator specializing in interior design.
Create a compelling 30-45 second Instagram Reel script for the following interior design project.

Project Description: {description}
Style: {style}
Target Audience: {audience}

Requirements:
- Duration: 30-45 seconds
- Break down into 5-7 scenes with specific timestamps
- Include dynamic transitions
- Provide detailed visual descriptions for each scene
- Add engaging voice-over suggestions
- Focus on visual storytelling and emotional appeal
- Include hook in first 3 seconds
- End with strong call-to-action

Return a JSON object with this structure:
{
  "duration": "30-45s",
  "scenes": [
    {
      "timestamp": "0:00-0:03",
      "duration": "3s",
      "description": "Scene description",
      "voiceOver": "What to say",
      "visuals": "Detailed visual description",
      "transition": "Transition type"
    }
  ],
  "fullScript": "Complete narrative script as a single string"
}`,

  thumbnailText: `You are a graphic design expert specializing in social media thumbnails.
Generate 3 compelling thumbnail text options for an Instagram Reel about the following interior design project.

Project Description: {description}
Style: {style}
Target Audience: {audience}

Requirements:
- Keep text short and punchy (3-5 words max)
- Use power words that create curiosity or emotion
- Make it easy to read at small sizes
- Create urgency or intrigue
- Focus on the transformation, benefit, or unique feature

Return ONLY a JSON array of 3 thumbnail text strings, no additional text.
Example format: ["STUNNING MAKEOVER", "Dream Kitchen Reveal", "Modern Luxury Living"]`,

  storyboard: `You are a video production storyboard artist specializing in interior design content.
Create a detailed storyboard with 6 frames for an Instagram Reel about the following interior design project.

Project Description: {description}
Style: {style}
Target Audience: {audience}

Requirements:
- Create 6 distinct frames covering the 30-45 second reel
- Each frame should represent a key moment
- Include timestamps, visual elements, camera angles, and production notes
- Focus on showcasing the space from different perspectives
- Include establishing shots, detail shots, and lifestyle shots
- Consider lighting and composition

Return a JSON array of 6 storyboard frames with this structure:
[
  {
    "frameNumber": 1,
    "timestamp": "0:00-0:05",
    "description": "Opening shot description",
    "visualElements": ["element1", "element2", "element3"],
    "cameraAngle": "Wide angle / Close-up / etc.",
    "notes": "Production notes or special instructions"
  }
]`
};

export function fillTemplate(template: string, params: {
  description: string;
  style?: string;
  audience?: string;
}): string {
  return template
    .replace('{description}', params.description)
    .replace('{style}', params.style || 'Modern and elegant')
    .replace('{audience}', params.audience || 'Home enthusiasts and design lovers');
}
