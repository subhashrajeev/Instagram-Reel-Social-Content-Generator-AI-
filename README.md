# AI Content Generator for Interior Design

A powerful, AI-driven social media content generator specifically designed for interior design professionals. Create professional Instagram captions, reel scripts, hashtags, storyboards, and thumbnail text in seconds using Claude or OpenAI's GPT models.

![AI Content Generator](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)

## Features

### Core Functionality
- **5 Caption Variants**: Generate multiple engaging Instagram caption options
- **20 Hashtags**: Get a mix of trending, niche, and popular hashtags
- **30-45s Reel Script**: Complete scene-by-scene breakdown with timestamps
- **Thumbnail Text**: 3 compelling thumbnail text options
- **Storyboard Frames**: 6-frame visual storyboard for your reel
- **Image Upload**: Optional project image for context-aware generation
- **Content Editor**: Edit, preview, copy, and download all generated content
- **Draft Management**: Save and load content drafts with local storage
- **Schedule Posts**: Stub implementation for scheduling (ready for API integration)

### Technical Features
- **Multi-Provider Support**: Works with both Anthropic Claude and OpenAI GPT
- **Configurable API Keys**: Securely store API credentials in browser
- **Customizable Prompts**: Built-in prompt templates that can be customized
- **Copy to Clipboard**: One-click copy for all content sections
- **Download Assets**: Export content as JSON or text files
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Type-Safe**: Full TypeScript implementation

## Quick Start

### Prerequisites
- Node.js 18+ installed
- An API key from either:
  - [Anthropic](https://console.anthropic.com/) (Claude)
  - [OpenAI](https://platform.openai.com/) (GPT)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Instagram-Reel-Social-Content-Generator-AI-
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### First-Time Setup

1. **Configure LLM Provider**:
   - Click on "LLM Configuration" at the top
   - Select your provider (Claude or OpenAI)
   - Enter your API key
   - Optionally specify a model (defaults: `claude-3-5-sonnet-20241022` or `gpt-4o`)
   - Click "Save Configuration"

2. **Generate Content**:
   - (Optional) Upload a project image
   - Enter a detailed project description
   - Add style and target audience (optional)
   - Click "Generate Content"
   - Wait 30-60 seconds for AI to generate all content

3. **Use Generated Content**:
   - Switch between caption variants
   - Copy hashtags to clipboard
   - Review and download the reel script
   - Check the storyboard frames
   - Save as a draft for later
   - Schedule for posting (stub)

## Project Structure

```
├── app/
│   ├── api/
│   │   └── generate-content/
│   │       └── route.ts          # API endpoint for content generation
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main application page
├── components/
│   ├── ContentEditor.tsx         # Content display & editing
│   ├── DraftManager.tsx          # Save/load drafts
│   ├── ImageUpload.tsx           # Image upload component
│   ├── LLMConfig.tsx             # API configuration
│   ├── SchedulePost.tsx          # Scheduling interface (stub)
│   └── Storyboard.tsx            # Storyboard display
├── lib/
│   ├── image-utils.ts            # Image processing utilities
│   ├── llm-client.ts             # LLM API client (Claude/OpenAI)
│   ├── prompt-templates.ts       # Default prompt templates
│   └── storage.ts                # Local storage utilities
├── types/
│   └── index.ts                  # TypeScript type definitions
└── README.md                     # This file
```

## Sample LLM Prompt Templates

The application uses carefully crafted prompt templates for each content type. You can customize these in `lib/prompt-templates.ts`.

### 1. Caption Generation Prompt

```typescript
const CAPTION_PROMPT = `You are an expert social media content creator specializing in interior design.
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
Example format: ["caption 1", "caption 2", "caption 3", "caption 4", "caption 5"]`;
```

**Sample Output:**
```json
[
  "Transform your space into a serene sanctuary ✨ Natural textures meet modern elegance",
  "Where minimalism meets warmth 🏡 Every detail tells a story of thoughtful design",
  "Clean lines, cozy vibes. This is what modern living looks like 🤍",
  "Proof that less really is more. Scandinavian simplicity at its finest 🌿",
  "Elevate your everyday with timeless design choices. Swipe for the full reveal →"
]
```

### 2. Hashtag Generation Prompt

```typescript
const HASHTAG_PROMPT = `You are a social media strategist specializing in interior design marketing.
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

Return ONLY a JSON array of 20 hashtag strings (including the # symbol), no additional text.`;
```

**Sample Output:**
```json
[
  "#InteriorDesign", "#HomeDecor", "#ModernHome", "#MinimalistInterior",
  "#ScandinavianDesign", "#InteriorInspiration", "#HomeStyle", "#DesignLovers",
  "#InteriorArchitecture", "#LivingRoomDecor", "#ModernLiving", "#HomeRenovation",
  "#InteriorStyling", "#HouseBeautiful", "#DesignInspo", "#CozyHome",
  "#NeutralDecor", "#MinimalistHome", "#InteriorDesignIdeas", "#HomeGoals"
]
```

### 3. Reel Script Generation Prompt

```typescript
const REEL_SCRIPT_PROMPT = `You are a viral Instagram Reels content creator specializing in interior design.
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

Return a JSON object with the specified structure.`;
```

**Sample Output:**
```json
{
  "duration": "35s",
  "scenes": [
    {
      "timestamp": "0:00-0:03",
      "duration": "3s",
      "description": "Hook - Before state or dramatic reveal tease",
      "voiceOver": "Watch this space transform...",
      "visuals": "Wide shot of empty/before space, quick zoom to key feature",
      "transition": "Quick cut"
    },
    {
      "timestamp": "0:03-0:10",
      "duration": "7s",
      "description": "Main living area reveal",
      "voiceOver": "We created a minimalist sanctuary using natural materials",
      "visuals": "Slow pan across living room, highlighting furniture and textures",
      "transition": "Smooth pan"
    }
  ],
  "fullScript": "Complete narrative script here..."
}
```

### 4. Thumbnail Text Generation Prompt

```typescript
const THUMBNAIL_PROMPT = `Generate 3 compelling thumbnail text options for an Instagram Reel.

Requirements:
- Keep text short and punchy (3-5 words max)
- Use power words that create curiosity or emotion
- Make it easy to read at small sizes
- Create urgency or intrigue
- Focus on the transformation, benefit, or unique feature`;
```

**Sample Output:**
```json
[
  "DREAM HOME REVEAL",
  "Before → After Magic",
  "Stunning Transformation"
]
```

### 5. Storyboard Generation Prompt

```typescript
const STORYBOARD_PROMPT = `Create a detailed storyboard with 6 frames for an Instagram Reel.

Requirements:
- Create 6 distinct frames covering the 30-45 second reel
- Each frame should represent a key moment
- Include timestamps, visual elements, camera angles, and production notes
- Focus on showcasing the space from different perspectives
- Include establishing shots, detail shots, and lifestyle shots
- Consider lighting and composition`;
```

**Sample Output:**
```json
[
  {
    "frameNumber": 1,
    "timestamp": "0:00-0:05",
    "description": "Establishing wide shot of the living room",
    "visualElements": ["Sofa", "Coffee table", "Plants", "Natural light"],
    "cameraAngle": "Wide angle, eye level",
    "notes": "Golden hour lighting, emphasize spaciousness"
  }
]
```

## Customizing Prompt Templates

You can customize the prompts in `lib/prompt-templates.ts`:

```typescript
import { PromptTemplates } from '@/types';

export const DEFAULT_PROMPT_TEMPLATES: PromptTemplates = {
  captions: `Your custom caption prompt here...`,
  hashtags: `Your custom hashtag prompt here...`,
  reelScript: `Your custom reel script prompt here...`,
  thumbnailText: `Your custom thumbnail prompt here...`,
  storyboard: `Your custom storyboard prompt here...`,
};
```

Template variables available:
- `{description}` - Project description
- `{style}` - Design style (e.g., "Modern", "Scandinavian")
- `{audience}` - Target audience (e.g., "Young professionals")

## API Reference

### POST /api/generate-content

Generate all social media content for a project.

**Request Body:**
```typescript
{
  llmConfig: {
    provider: 'claude' | 'openai',
    apiKey: string,
    model?: string  // Optional
  },
  projectDescription: string,
  imageBase64?: string,  // Optional
  style?: string,  // Optional
  targetAudience?: string,  // Optional
  customPrompts?: Partial<PromptTemplates>  // Optional
}
```

**Response:**
```typescript
{
  success: boolean,
  content?: {
    captions: string[],
    hashtags: string[],
    reelScript: {
      duration: string,
      scenes: ReelScene[],
      fullScript: string
    },
    thumbnailText: string[],
    storyboard: StoryboardFrame[]
  },
  error?: string
}
```

## Environment Variables

The application doesn't require environment variables as API keys are configured through the UI and stored in browser's local storage. However, you can add these for server-side configuration:

```bash
# Optional: Default LLM provider
NEXT_PUBLIC_DEFAULT_LLM_PROVIDER=claude

# Optional: For server-side API key management (not implemented)
ANTHROPIC_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
```

## Local Storage Schema

The app stores data in browser's local storage:

```typescript
// LLM Configuration
localStorage.setItem('llm_config', JSON.stringify({
  provider: 'claude',
  apiKey: 'sk-ant-...',
  model: 'claude-3-5-sonnet-20241022'
}));

// Content Drafts
localStorage.setItem('content_drafts', JSON.stringify([
  {
    id: 'unique-id',
    projectName: 'Modern Living Room',
    imageUrl: 'base64-string',
    content: { /* generated content */ },
    createdAt: '2025-01-15T10:30:00Z',
    updatedAt: '2025-01-15T10:30:00Z',
    scheduledFor: '2025-01-16T09:00:00Z'  // Optional
  }
]));
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy (no environment variables needed)

### Other Platforms

```bash
# Build the application
npm run build

# Start production server
npm start
```

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render
- DigitalOcean App Platform

## Performance Optimization

- Content generation typically takes 30-60 seconds
- All 5 content types are generated in parallel
- Images are converted to base64 for vision-capable models
- Local storage is used for drafts (no database required)
- Responsive images and lazy loading implemented

## Security Considerations

- API keys are stored in browser's local storage (client-side only)
- Never commit API keys to version control
- Use environment variables for server-side keys if implementing server-side generation
- HTTPS is required in production for secure API communication

## Troubleshooting

### "Please configure your LLM API key first"
- Open LLM Configuration panel
- Select provider and enter valid API key
- Click Save Configuration

### "Failed to generate content"
- Check your API key is valid
- Ensure you have credits/quota with your LLM provider
- Check browser console for detailed error messages
- Try with a shorter project description

### Image upload not working
- Ensure image is under 10MB
- Supported formats: JPG, PNG, WebP
- Try a different image or reduce file size

### Draft not saving
- Check browser's local storage is enabled
- Clear space if storage quota is exceeded
- Try a different browser

## Future Enhancements

- [ ] Instagram API integration for direct posting
- [ ] Video generation from storyboard
- [ ] Multi-language support
- [ ] Team collaboration features
- [ ] Analytics and performance tracking
- [ ] Batch content generation
- [ ] Custom brand voice training
- [ ] Integration with scheduling tools (Buffer, Hootsuite)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this for personal or commercial projects.

## Support

For issues, questions, or feature requests, please open an issue on GitHub.

---

Built with ❤️ using Next.js, TypeScript, TailwindCSS, and AI
