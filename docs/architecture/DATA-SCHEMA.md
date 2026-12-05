# 数据模型与接口规范 — DATA-SCHEMA

所有结构化数据集中存放于 `src/data/`，并通过 `src/types/domain.ts` 定义严格 TypeScript 类型与运行时校验函数。

## 1. 品牌模型 (`BrandRecord`)

对应 `src/data/brands/*.ts`，包含全部必需字段：
- `brand_id`, `brand_name`, `brand_slug`, `brand_logo`, `brand_website`, `brand_type`
- `brand_description`, `brand_positioning`, `brand_features`
- `pricing_reference`, `traffic_allowance`, `network_routes`, `protocols`, `supported_clients`
- `streaming_support`, `ai_compatibility`, `device_support`, `customer_service`
- `advantages`, `limitations`, `risk_notes`
- `references`（来源 URL + 核验日期 + 证据类型）
- `last_verified`
- `promotion_status` (`active` | `pending` | `disabled`), `promotion_url`, `promotion_disclosure`, `promotion_start`, `promotion_end`

## 2. 统一套餐模型 (`PricingPlan`)

对应 `src/data/pricing/plans.ts`（全站唯一价格真相源，禁止页面硬编码）：
- `plan_id`, `brand_id`, `brand_name`, `brand_slug`, `plan_name`, `tier_order` (1..4)
- `monthly_price`, `quarterly_price`, `semiannual_price`, `annual_price`, `onetime_price`（未知标记 `待核验` 或 `null`）
- `currency`, `monthly_traffic`, `traffic_multiplier`, `route_type`, `device_limit`, `use_cases`
- `updated_at`, `source_name`, `source_url`

展示规则：固定按 `月付 → 年付 → 一次性` 顺序，完整直接展示四档，禁止智能推荐/自动选择/隐藏档位。

## 3. 评测证据模型 (`ReviewRecord`)

对应 `src/data/reviews/*.ts`：
- `review_slug`, `brand_id`, `title`, `summary`, `target_audience`
- `test_date`, `test_environment`, `test_device`, `isp`, `tested_routes`, `test_method`
- `evidence_tier`: `'A-官方公开资料' | 'B-用户提供资料' | 'C-第三方公开资料' | 'D-实际测试记录' | 'E-编辑分析'`
- `dimensions`: 15 维评分与观察说明（价格、流量、线路、覆盖、延迟、丢包、下载、上传、晚高峰、AI 兼容、流媒体兼容、客户端兼容、设备支持、客服、套餐适用性）
- `observed_results`, `limitations`, `sources`, `updated_at`
