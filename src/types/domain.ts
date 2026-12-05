export type VerificationState = 'verified' | 'pending' | 'partial';

export type EvidenceTier =
  | 'A-官方公开资料'
  | 'B-用户提供资料'
  | 'C-第三方公开资料'
  | 'D-实际测试记录'
  | 'E-编辑分析';

export interface DataSourceRef {
  label: string;
  url: string;
  evidence_tier: EvidenceTier;
  verified_at: string;
}

export interface BrandRecord {
  brand_id: string;
  brand_name: string;
  brand_slug: string;
  brand_logo: string;
  brand_website: string;
  brand_type: string;
  brand_description: string;
  brand_positioning: string;
  brand_features: string[];
  pricing_reference: string;
  traffic_allowance: string;
  network_routes: string[];
  protocols: string[];
  supported_clients: string[];
  streaming_support: string;
  ai_compatibility: string;
  device_support: string;
  customer_service: string;
  advantages: string[];
  limitations: string[];
  risk_notes: string[];
  references: DataSourceRef[];
  last_verified: string;
  promotion_status: 'active' | 'pending' | 'disabled';
  promotion_url: string;
  promotion_type?: string;
  promotion_disclosure: string;
  promotion_start?: string;
  promotion_end?: string;
  editorial_tier: 'flagship' | 'balanced' | 'entry' | 'pending';
  verification_state: VerificationState;
  featured_badge?: string;
  coupon_code?: string;
  coupon_discount?: string;
}

export interface PricingPlan {
  plan_id: string;
  brand_id: string;
  brand_name: string;
  brand_slug: string;
  plan_name: string;
  tier_order: number;
  monthly_price: number | null;
  quarterly_price: number | null;
  semiannual_price: number | null;
  annual_price: number | null;
  onetime_price: number | null;
  currency: string;
  monthly_traffic: string;
  traffic_multiplier: string;
  route_type: string;
  device_limit: string;
  use_cases: string[];
  updated_at: string;
  source_name: string;
  source_url: string;
  price_note?: string;
}

export interface ReviewDimension {
  dimension: string;
  score: number | null;
  evidence_tier: EvidenceTier;
  observation: string;
}

export interface ReviewRecord {
  review_slug: string;
  brand_id: string;
  brand_name: string;
  title: string;
  summary: string;
  target_audience: string[];
  test_date: string;
  test_environment: string;
  test_device: string;
  isp: string;
  tested_routes: string[];
  test_method: string;
  overall_verdict: string;
  dimensions: ReviewDimension[];
  observed_results: string[];
  limitations: string[];
  sources: DataSourceRef[];
  updated_at: string;
}

export interface ClientProfile {
  slug: string;
  name: string;
  kernel: string;
  platforms: string[];
  license: string;
  protocols: string[];
  summary: string;
  highlights: string[];
  install_steps: string[];
  subscription_steps: string[];
  common_issues: { question: string; answer: string }[];
  official_url: string;
  last_verified: string;
}

export interface NetworkTopic {
  slug: string;
  name: string;
  category: 'line' | 'metric' | 'protocol';
  osi_layer: string;
  direct_answer: string;
  latency_range: string;
  anti_blocking: string;
  cost_level: string;
  use_cases: string[];
  key_points: string[];
  limitations: string[];
  updated_at: string;
}

export interface WikiTerm {
  slug: string;
  term: string;
  english_name: string;
  category: string;
  direct_definition: string;
  explanation: string;
  related_terms: string[];
  updated_at: string;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  related_url: string;
}
