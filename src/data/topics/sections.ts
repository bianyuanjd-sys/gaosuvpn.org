import type { SectionTopicItem } from './types';
import { VPN_RECOMMEND_TOPICS } from './vpn-recommend';
import { AI_NETWORK_TOPICS } from './ai-network';
import { STREAMING_TOPICS } from './streaming';
import { TUTORIALS_TOPICS } from './tutorials';
import { DIAGNOSTICS_TOPICS } from './diagnostics';

export type { SectionTopicItem, TopicContentSection, TopicFaqItem } from './types';

export const SECTION_TOPICS: SectionTopicItem[] = [
  ...VPN_RECOMMEND_TOPICS,
  ...AI_NETWORK_TOPICS,
  ...STREAMING_TOPICS,
  ...TUTORIALS_TOPICS,
  ...DIAGNOSTICS_TOPICS,
];

export function getTopicsBySection(section: SectionTopicItem['section']): SectionTopicItem[] {
  return SECTION_TOPICS.filter((t) => t.section === section);
}
