export interface TopicContentSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: {
    lang?: string;
    content: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface TopicFaqItem {
  question: string;
  answer: string;
}

export interface SectionTopicItem {
  section: 'vpn-recommend' | 'ai-network' | 'streaming' | 'tutorials' | 'diagnostics' | 'news';
  slug: string;
  title: string;
  description: string;
  directAnswer: string;
  points: string[];
  sections?: TopicContentSection[];
  checklist: string[];
  faqs?: TopicFaqItem[];
  relatedLinks: { label: string; href: string }[];
  updatedAt: string;
}
