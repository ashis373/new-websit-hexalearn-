export interface MultimediaDemoItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  categorySlug: string;
  description: string;
  techToolTagPill: string;
  primaryCtaText: string;
  imageUrl: string;
  videoUrl: string;
  capabilities: string[];
  formatOrSoftware: string[];
  duration: string;
  resolution: string;
  featured?: boolean;
  accentColor: string;
  thumbnailGradient: string;
  iconName: string;
  tags: string[];
  clientImpact: string;
  deliverableType: string;
}

export const MULTIMEDIA_DEMO_CATEGORIES = [
  'All Creative',
  'Character Animation',
  'Whiteboard Animation',
  'Audio / Video Editing',
  'Explainer Videos',
  'Motion Graphics Animation',
  '3D Animation'
] as const;

export const MULTIMEDIA_DEMOS_DATA: MultimediaDemoItem[] = [
  // 01. Character Animation
  {
    id: 'character-animation',
    title: 'Character Animation',
    subtitle: 'Expressive character rigging, lip-syncing and fluid motion storytelling',
    category: 'Character Animation',
    categorySlug: 'character-animation',
    description: 'Expressive character rigging, lip-syncing, and fluid motion storytelling designed to humanize complex narratives and boost viewer retention.',
    techToolTagPill: '2D/3D Animation · Sketch and Illustration',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/multimedia/demo/Character Animation.png',
    videoUrl: 'https://hexalearn.com/democourses/multimedia/Sugarcane%20to%20Ethanol%20Process%20in%203D%20Animation%20%20Industrial%20Plant%20Visualization%20-%20HexaLearn%20Solutions%20(1080p,%20h264)%20(1).mp4',
    capabilities: [
      'Character rigging',
      'Lip-sync animation',
      'Fluid 2D/3D motion',
      'Illustrated storyboarding'
    ],
    formatOrSoftware: ['Toon Boom Harmony', 'After Effects', 'Blender', 'Photoshop'],
    duration: '1:15 Min',
    resolution: '1080p Full HD',
    featured: true,
    accentColor: '#8b5cf6',
    thumbnailGradient: 'linear-gradient(135deg, #1e1b4b 0%, #4c1d95 100%)',
    iconName: 'Sparkles',
    tags: ['2D/3D Animation', 'Character Rigging', 'Lip Sync', 'Storytelling'],
    clientImpact: 'Increased learner retention by 46% through authentic character-led narrative simulations.',
    deliverableType: 'Character animation demo'
  },

  // 02. Whiteboard Animation
  {
    id: 'whiteboard-animation',
    title: 'Whiteboard Animation',
    subtitle: 'Step-by-step visual scribing and illustrated sequences',
    category: 'Whiteboard Animation',
    categorySlug: 'whiteboard-animation',
    description: 'Step-by-step visual scribing that breaks down intricate processes, training modules, and business concepts into clear, memorable illustrated sequences.',
    techToolTagPill: 'Sketch and Illustration · Visualization',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/multimedia/demo/Whiteboard Animation.png',
    videoUrl: 'https://hexalearn.com/democourses/multimedia/Stunning%203D%20Architectural%20Visualisation%20&%20Animation%20by%20HexaLearn%20-%20HexaLearn%20Solutions%20(1080p,%20h264).mp4',
    capabilities: [
      'Visual scribing',
      'Hand-drawn illustration',
      'Process breakdown',
      'Illustrated training flow'
    ],
    formatOrSoftware: ['Illustrator', 'VideoScribe', 'After Effects', 'Adobe Audition'],
    duration: '1:45 Min',
    resolution: '1080p Full HD',
    featured: true,
    accentColor: '#00d2d4',
    thumbnailGradient: 'linear-gradient(135deg, #042f2e 0%, #0e7490 100%)',
    iconName: 'Palette',
    tags: ['Visual Scribing', 'Sketching', 'Process Breakdown', 'Animated Flow'],
    clientImpact: 'Simplified complex corporate compliance policies, achieving 98% course completion.',
    deliverableType: 'Whiteboard scribing animation'
  },

  // 03. Audio / Video Editing
  {
    id: 'audio-video-editing',
    title: 'Audio / Video Editing',
    subtitle: 'Studio-grade audio enhancement, dubbing and dynamic video editing',
    category: 'Audio / Video Editing',
    categorySlug: 'audio-video-editing',
    description: 'Professional audio enhancement, voiceover editing, multi-language dubbing synchronization, seamless video transitions, and custom sound design crafted to deliver polished, engaging, and high-quality multimedia experiences.',
    techToolTagPill: 'Audio Editing · Video Editing · Sound Design · Voiceover',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/multimedia/demo/Audio  Video Editing.png',
    videoUrl: 'https://hexalearn.com/democourses/multimedia/Elearning%20Creative%20Video%20Presentation%20%20Best%20Corporate%20Profile%20Video%20-%20HexaLearn%20Solutions%20(720p,%20h264).mp4',
    capabilities: [
      'Audio enhancement',
      'Voiceover editing',
      'Multi-language dubbing',
      'Sound design & mixing'
    ],
    formatOrSoftware: ['Premiere Pro', 'DaVinci Resolve', 'Adobe Audition', 'Pro Tools'],
    duration: '2:00 Min',
    resolution: '720p HD',
    featured: true,
    accentColor: '#ec4899',
    thumbnailGradient: 'linear-gradient(135deg, #18181b 0%, #be185d 100%)',
    iconName: 'Film',
    tags: ['Voiceover Sync', 'Spatial Audio', 'Color Grading', 'Broadcast Master'],
    clientImpact: 'Delivered synchronized corporate video localization across 14 global enterprise markets.',
    deliverableType: 'Audio/video post-production suite'
  },

  // 04. Explainer Videos
  {
    id: 'explainer-videos',
    title: 'Explainer Videos',
    subtitle: 'High-impact kinetic typography and product demo storytelling',
    category: 'Explainer Videos',
    categorySlug: 'explainer-videos',
    description: 'High-impact kinetic typography, dynamic iconography, and concise visual storytelling built to simplify product demos and accelerate audience onboarding.',
    techToolTagPill: 'Motion Graphics · Video Composition',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/multimedia/demo/Explainer Videos.png',
    videoUrl: 'https://hexalearn.com/democourses/multimedia/Discover%20the%20Advantages%20of%20eLearning%20Unlocking%20the%20Potential%20of%20Online%20Education%20-%20HexaLearn%20Solutions%20(720p,%20h264).mp4',
    capabilities: [
      'Kinetic typography',
      'Product demo framings',
      'Dynamic iconography',
      'Audience onboarding'
    ],
    formatOrSoftware: ['After Effects', 'Cinema 4D', 'Illustrator', 'Premiere Pro'],
    duration: '1:30 Min',
    resolution: '720p HD',
    featured: true,
    accentColor: '#f59e0b',
    thumbnailGradient: 'linear-gradient(135deg, #1c1917 0%, #b45309 100%)',
    iconName: 'Play',
    tags: ['Explainer Videos', 'Kinetic Type', 'Product Demo', 'SaaS Onboarding'],
    clientImpact: 'Accelerated software adoption by 58% during global customer rollouts.',
    deliverableType: 'Enterprise explainer video'
  },

  // 05. Motion Graphics Animation
  {
    id: 'motion-graphics-animation',
    title: 'Motion Graphics Animation',
    subtitle: 'Kinetic typography, animated infographics and visual transitions',
    category: 'Motion Graphics Animation',
    categorySlug: 'motion-graphics-animation',
    description: 'Dynamic motion graphics, kinetic typography, animated infographics, and engaging visual transitions crafted to transform complex information into compelling visual experiences and enhance audience engagement.',
    techToolTagPill: 'Motion Graphics · 2D Animation · Visual Effects',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/multimedia/demo/Motion Graphics Animation.png',
    videoUrl: 'https://hexalearn.com/democourses/multimedia/Code%20Optimization%20Techniques%20Improving%20Performance%20and%20Maintaining%20Quality%20-%20HexaLearn%20Solutions%20(720p,%20h264).mp4',
    capabilities: [
      'Animated infographics',
      'Kinetic typography',
      'Visual effects (VFX)',
      'Choreographed transitions'
    ],
    formatOrSoftware: ['After Effects', 'Cinema 4D', 'Illustrator', 'Audition'],
    duration: '1:15 Min',
    resolution: '720p HD',
    featured: true,
    accentColor: '#3b82f6',
    thumbnailGradient: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)',
    iconName: 'Activity',
    tags: ['Motion Graphics', '2D Animation', 'Infographics', 'Visual Transitions'],
    clientImpact: 'Turned multi-tier technical data sheets into an intuitive 90-second visual presentation.',
    deliverableType: 'Motion graphics production'
  },

  // 06. 3D Animation
  {
    id: '3d-animation',
    title: '3D Animation',
    subtitle: 'Photorealistic 3D modelling, cinematic lighting and industrial simulation',
    category: '3D Animation',
    categorySlug: '3d-animation',
    description: 'High-quality 3D modelling, texturing, lighting, and realistic animation designed to bring products, characters, and concepts to life through immersive visual storytelling and cinematic experiences.',
    techToolTagPill: '3D Modelling · 3D Animation · Rendering & Visualization',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/multimedia/demo/3D Animation.png',
    videoUrl: 'https://hexalearn.com/democourses/multimedia/Logistics%20Order%20to%20Delivery%20Process%20Explained%20in%203D%20Animation%20-%20HexaLearn%20Solutions%20(1080p,%20h264).mp4',
    capabilities: [
      '3D modelling & rigging',
      'Texturing & PBR materials',
      'Cinematic lighting',
      'Realistic physics simulation'
    ],
    formatOrSoftware: ['Blender', 'Cinema 4D', 'Octane Render', 'Substance 3D'],
    duration: '1:50 Min',
    resolution: '1080p Full HD',
    featured: true,
    accentColor: '#67C84A',
    thumbnailGradient: 'linear-gradient(135deg, #052e16 0%, #15803d 100%)',
    iconName: 'Box',
    tags: ['3D Animation', 'Industrial Plant', 'Mechanical Rig', 'Photorealistic'],
    clientImpact: 'Enabled remote global engineering teams to inspect complex industrial process pipelines.',
    deliverableType: '3D cinematic animation'
  }
];

export const FEATURED_MULTIMEDIA_DEMOS = MULTIMEDIA_DEMOS_DATA.filter(d => d.featured);
