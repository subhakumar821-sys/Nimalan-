import { PromptTemplate } from './types';

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'universal',
    name: 'Universal / Realistic',
    description: 'High-quality, detailed, cinematic lighting.',
    icon: 'Camera',
    template: 'A beautiful high-quality image of [Subject], detailed, cinematic lighting, soft shadows, vibrant colors, ultra-realistic, 4K',
    defaultAspectRatio: '16:9'
  },
  {
    id: 'kids',
    name: 'Kids / Cartoon',
    description: 'Cute, colorful, Pixar-style illustration.',
    icon: 'Smile',
    template: 'Cute cartoon illustration of [Subject], colorful background, soft lighting, rounded shapes, Pixar style, bright colors, high quality',
    defaultAspectRatio: '1:1'
  },
  {
    id: '3d',
    name: '3D Animated',
    description: 'Disney/Pixar style 3D render.',
    icon: 'Box',
    template: '3D animated character [Subject], smooth textures, bright lighting, Disney Pixar style, high quality 3D render, colorful environment',
    defaultAspectRatio: '1:1'
  },
  {
    id: 'village',
    name: 'Village / Story',
    description: 'Peaceful, cinematic storybook scenes.',
    icon: 'Home',
    template: 'Peaceful village morning scene, [Subject], small houses, green trees, birds flying, warm sunlight, cinematic wide shot, storybook illustration, ultra HD',
    defaultAspectRatio: '16:9'
  },
  {
    id: 'anime',
    name: 'Anime Style',
    description: 'Studio Ghibli inspired, soft pastel colors.',
    icon: 'Sparkles',
    template: 'Anime style illustration of [Subject], soft pastel colors, detailed eyes, cinematic lighting, Studio Ghibli inspired, high resolution',
    defaultAspectRatio: '16:9'
  },
  {
    id: 'youtube',
    name: 'YouTube Thumbnail',
    description: 'High contrast, eye-catching, ultra sharp.',
    icon: 'Youtube',
    template: 'Eye-catching YouTube thumbnail of [Subject], bright colors, high contrast, clean background, expressive face, ultra sharp, professional digital art',
    defaultAspectRatio: '16:9'
  },
  {
    id: 'app_template',
    name: 'Pro App Template',
    description: 'Structured prompt for professional results.',
    icon: 'LayoutTemplate',
    template: '[Who/What], [Doing what], [Style], [Mood], [Lighting], [Colors], ultra-detailed, cinematic, 4K',
    defaultAspectRatio: '16:9'
  }
];

export const ASPECT_RATIOS = ['1:1', '3:4', '4:3', '9:16', '16:9'] as const;
