╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 LearnSaaS - 完整 SaaS 框架实现计划
                                                                                                                     
 Context                                                

 从零搭建一个生产就绪的全栈 SaaS 框架，涵盖认证、支付(含微信/支付宝)、多租户、AI 集成、邮件系统等所有模块。基于 7
 个并行研究代理的调研结论，选定最优技术栈，独立实现每个模块。

 ---
 技术栈

 ┌────────┬─────────────────────────────┬───────────────────────────────────────┐
 │  层级  │            选型             │                 理由                  │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ 框架   │ Next.js 15 + React 19       │ App Router, Server Actions, RSC       │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ 语言   │ TypeScript (strict)         │ 端到端类型安全                        │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ 数据库 │ PostgreSQL via Neon         │ Serverless, scale-to-zero, 分支工作流 │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ ORM    │ Drizzle ORM                 │ 7.4kb, Edge 兼容, SQL 透明            │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ 认证   │ Auth.js v5                  │ JWT, OAuth, 零供应商锁定              │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ 支付   │ Stripe (含 WeChat/Alipay)   │ 国际+中国支付统一方案                 │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ UI     │ shadcn/ui + Tailwind CSS v4 │ 组件所有权, CSS-first                 │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ 表单   │ React Hook Form + Zod       │ 类型安全, 最小重渲染                  │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ AI     │ Vercel AI SDK               │ 流式 UI, 多 Provider                  │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ 向量库 │ pgvector (Neon 内置)        │ 无额外服务                            │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ 邮件   │ React Email + Resend        │ 组件化模板                            │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ 缓存   │ Upstash Redis               │ Serverless, 速率限制                  │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ 动画   │ Framer Motion               │ 120fps, RSC 兼容                      │
 ├────────┼─────────────────────────────┼───────────────────────────────────────┤
 │ 部署   │ Vercel                      │ Edge Functions, Analytics             │
 └────────┴─────────────────────────────┴───────────────────────────────────────┘

 ---
 外部服务配置清单 (实现前必须完成)

 ┌────────────┬────────────────┬────────────────────────────────┬──────────────────────────────────────────────────┐
 │    服务    │      用途      │            注册地址            │                    需要的凭证                    │
 ├────────────┼────────────────┼────────────────────────────────┼──────────────────────────────────────────────────┤
 │ Neon       │ PostgreSQL     │ neon.tech                      │ DATABASE_URL                                     │
 │            │ 数据库         │                                │                                                  │
 ├────────────┼────────────────┼────────────────────────────────┼──────────────────────────────────────────────────┤
 │ Vercel     │ 部署           │ vercel.com                     │ Vercel CLI 登录                                  │
 ├────────────┼────────────────┼────────────────────────────────┼──────────────────────────────────────────────────┤
 │ Stripe     │ 支付           │ dashboard.stripe.com           │ STRIPE_SECRET_KEY, STRIPE_PUBLISHABLE_KEY,       │
 │            │                │                                │ STRIPE_WEBHOOK_SECRET                            │
 ├────────────┼────────────────┼────────────────────────────────┼──────────────────────────────────────────────────┤
 │ Resend     │ 邮件           │ resend.com                     │ RESEND_API_KEY                                   │
 ├────────────┼────────────────┼────────────────────────────────┼──────────────────────────────────────────────────┤
 │ Upstash    │ Redis 缓存     │ console.upstash.com            │ UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN │
 ├────────────┼────────────────┼────────────────────────────────┼──────────────────────────────────────────────────┤
 │ Google     │ OAuth          │ console.cloud.google.com       │ GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET           │
 │ Cloud      │                │                                │                                                  │
 ├────────────┼────────────────┼────────────────────────────────┼──────────────────────────────────────────────────┤
 │ GitHub     │ OAuth          │ github.com/settings/developers │ GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET           │
 ├────────────┼────────────────┼────────────────────────────────┼──────────────────────────────────────────────────┤
 │ OpenAI     │ AI (主力)      │ platform.openai.com            │ OPENAI_API_KEY                                   │
 ├────────────┼────────────────┼────────────────────────────────┼──────────────────────────────────────────────────┤
 │ Anthropic  │ AI (高级)      │ console.anthropic.com          │ ANTHROPIC_API_KEY                                │
 └────────────┴────────────────┴────────────────────────────────┴──────────────────────────────────────────────────┘

 额外生成: AUTH_SECRET (用 openssl rand -base64 32)

 Stripe 中国支付配置

 - 在 Stripe Dashboard > Settings > Payment Methods 中启用 WeChat Pay 和 Alipay
 - Stripe 原生支持这两种支付方式，无需中国商户账号
 - 限制: 仅支持一次性支付，不支持自动续费订阅
 - 策略: 国际用户 Stripe 自动续费，中国用户手动续费 + 预付费积分

 ---
 项目结构

 learnsaas/
 ├── app/
 │   ├── (auth)/                    # 认证页面组
 │   │   ├── login/page.tsx
 │   │   ├── register/page.tsx
 │   │   └── layout.tsx
 │   ├── (dashboard)/               # 仪表板 (受保护)
 │   │   ├── layout.tsx             # Sidebar + Header 布局
 │   │   ├── dashboard/page.tsx     # 概览
 │   │   ├── [orgSlug]/             # 多租户动态路由
 │   │   │   ├── page.tsx
 │   │   │   ├── members/page.tsx
 │   │   │   ├── billing/page.tsx
 │   │   │   ├── ai/page.tsx
 │   │   │   └── settings/page.tsx
 │   │   └── new-organization/page.tsx
 │   ├── (marketing)/               # 营销页面
 │   │   ├── page.tsx               # Landing page
 │   │   ├── pricing/page.tsx
 │   │   └── layout.tsx
 │   ├── api/
 │   │   ├── auth/[...nextauth]/route.ts
 │   │   ├── webhooks/stripe/route.ts
 │   │   └── ai/chat/route.ts
 │   ├── layout.tsx                 # Root layout
 │   ├── error.tsx
 │   └── global-error.tsx
 ├── actions/                       # Server Actions
 │   ├── auth.ts
 │   ├── organizations.ts
 │   ├── memberships.ts
 │   └── billing.ts
 ├── components/
 │   ├── ui/                        # shadcn/ui 原始组件
 │   ├── layouts/                   # 布局组件
 │   │   ├── dashboard-sidebar.tsx
 │   │   └── dashboard-header.tsx
 │   ├── blocks/                    # 产品级组合组件
 │   │   ├── organization-switcher.tsx
 │   │   ├── billing-actions.tsx
 │   │   └── pricing-cards.tsx
 │   └── theme-provider.tsx
 ├── lib/
 │   ├── auth/
 │   │   ├── config.ts              # Auth.js 配置 (edge 兼容)
 │   │   ├── index.ts               # NextAuth 导出
 │   │   ├── session.ts             # getSession, requireAuth
 │   │   ├── rbac.ts                # 角色权限系统
 │   │   └── org-context.ts         # 组织上下文
 │   ├── db/
 │   │   ├── index.ts               # Drizzle 客户端
 │   │   └── schema/
 │   │       ├── index.ts           # 统一导出
 │   │       ├── auth.ts            # users, accounts, sessions
 │   │       ├── organizations.ts   # orgs, memberships, invitations
 │   │       ├── billing.ts         # plans, subscriptions, webhooks
 │   │       └── ai.ts              # usage, conversations, documents
 │   ├── stripe/
 │   │   ├── config.ts              # Stripe 客户端 + 计划定义
 │   │   ├── customer.ts            # 客户管理
 │   │   └── checkout.ts            # Checkout + Portal
 │   ├── ai/
 │   │   ├── config.ts              # Provider 配置 + 成本定义
 │   │   ├── usage-tracker.ts       # Token 用量追踪
 │   │   ├── rate-limiter.ts        # AI 速率限制
 │   │   └── embeddings.ts          # RAG: 向量存储 + 检索
 │   ├── email/
 │   │   ├── index.ts               # Resend 客户端
 │   │   └── templates.ts           # 发送函数封装
 │   └── errors/index.ts            # 自定义错误类
 ├── emails/                        # React Email 模板
 │   ├── welcome.tsx
 │   ├── invitation.tsx
 │   └── payment-receipt.tsx
 ├── middleware.ts                  # Auth 守卫 + 速率限制
 ├── drizzle.config.ts
 ├── vitest.config.ts
 ├── playwright.config.ts
 └── .env.example

 ---
 实现阶段

 Phase 1: 项目基础 + 数据库

 目标: 初始化项目，安装依赖，定义完整数据库 Schema

 步骤:
 1. npx create-next-app@latest 初始化 Next.js 15 项目
 2. 安装全部依赖 (drizzle-orm, next-auth, stripe, ai, zod, shadcn, 等)
 3. 配置 TypeScript strict mode, Prettier, ESLint
 4. 配置 Vitest + Playwright 测试框架
 5. 创建 Drizzle Schema (分文件: auth, organizations, billing, ai)
   - users, accounts, sessions, verification_tokens
   - organizations, memberships, invitations
   - subscription_plans, subscriptions, webhook_events
   - api_keys, usage_tracking, ai_conversations, documents (pgvector)
   - audit_logs
 6. 配置 drizzle.config.ts, 连接 Neon
 7. 运行 db:generate + db:push 创建表
 8. 在 Neon 控制台启用 pgvector: CREATE EXTENSION IF NOT EXISTS vector
 9. 创建 .env.example 列出所有环境变量

 关键文件: lib/db/schema/*.ts, lib/db/index.ts, drizzle.config.ts
 验证: npm run db:studio 查看所有表已创建

 Phase 2: 认证系统

 目标: Auth.js v5 配置，OAuth 登录，JWT 会话，中间件保护

 步骤:
 1. 创建 lib/auth/config.ts - Auth.js 配置 (Google + GitHub OAuth)
 2. 创建 lib/auth/index.ts - 导出 handlers, auth, signIn, signOut
 3. 创建 lib/auth/session.ts - getSession, requireAuth (React cache)
 4. 创建 app/api/auth/[...nextauth]/route.ts
 5. 创建 middleware.ts - 路由保护 + Upstash 速率限制
 6. 创建 app/(auth)/login/page.tsx - OAuth 登录页
 7. 创建 app/(auth)/layout.tsx

 关键文件: lib/auth/config.ts, middleware.ts
 验证: 访问 /login, 完成 OAuth 流程, 重定向到 /dashboard

 Phase 3: RBAC + 多租户

 目标: 组织管理, 角色权限, 团队邀请

 步骤:
 1. 创建 lib/auth/rbac.ts - 权限定义 (owner/admin/member/viewer)
 2. 创建 lib/auth/org-context.ts - 组织上下文查询
 3. 创建 actions/organizations.ts - createOrg, updateOrg, getOrgs (Zod 验证)
 4. 创建 actions/memberships.ts - inviteMember, removeMember, updateRole
 5. 创建 components/blocks/organization-switcher.tsx - 组织切换 (cmdk)
 6. 创建 app/(dashboard)/new-organization/page.tsx
 7. 创建 app/(dashboard)/[orgSlug]/members/page.tsx - 成员管理
 8. 创建 app/(dashboard)/[orgSlug]/settings/page.tsx

 关键文件: lib/auth/rbac.ts, actions/organizations.ts
 验证: 创建组织, 邀请成员, 切换组织, 权限限制生效

 Phase 4: UI 框架 + Dashboard 布局

 目标: shadcn/ui 初始化, Dashboard 布局, 暗色模式

 步骤:
 1. npx shadcn@latest init (New York 风格, Zinc 配色, CSS variables)
 2. 安装组件: button, input, label, card, dropdown-menu, dialog, table, form, avatar, badge, separator, sheet, tabs,
  command, scroll-area
 3. 创建 components/theme-provider.tsx (next-themes)
 4. 创建 components/layouts/dashboard-sidebar.tsx - 可折叠侧边栏
 5. 创建 components/layouts/dashboard-header.tsx - 用户菜单 + 组织切换
 6. 创建 app/(dashboard)/layout.tsx - 组合布局
 7. 创建 app/(dashboard)/dashboard/page.tsx - 概览卡片
 8. 创建 app/layout.tsx - Root layout (字体, 主题, Toaster)

 关键文件: components/layouts/*, app/(dashboard)/layout.tsx
 验证: Dashboard 正常渲染, 侧边栏导航工作, 暗色模式切换

 Phase 5: Stripe 支付系统

 目标: 订阅管理, Checkout, Webhook, Customer Portal, 微信/支付宝

 步骤:
 1. 创建 lib/stripe/config.ts - Stripe 客户端 + PLANS 定义 (Free/Pro/Enterprise)
 2. 创建 lib/stripe/customer.ts - getOrCreateStripeCustomer
 3. 创建 lib/stripe/checkout.ts - createCheckoutSession (含 wechat_pay, alipay), createBillingPortalSession
 4. 创建 app/api/webhooks/stripe/route.ts - Webhook 处理
   - 签名验证 (raw body)
   - 幂等性检查 (event.id 去重)
   - 处理: checkout.session.completed, subscription.updated/deleted, invoice.payment_failed
 5. 创建 actions/billing.ts - createCheckout, manageBilling Server Actions
 6. 创建 app/(dashboard)/[orgSlug]/billing/page.tsx - 账单管理页
 7. 创建 components/blocks/billing-actions.tsx - 升级/管理按钮
 8. 创建 app/(marketing)/pricing/page.tsx - 定价页 (年/月切换)
 9. 创建 components/blocks/pricing-cards.tsx - 定价卡片组件

 关键文件: lib/stripe/checkout.ts, app/api/webhooks/stripe/route.ts
 验证: stripe listen --forward-to localhost:3000/api/webhooks/stripe, 完成测试支付, 验证 webhook 处理

 Phase 6: AI 集成

 目标: AI 聊天, RAG, Token 追踪, 成本优化

 步骤:
 1. 创建 lib/ai/config.ts - Provider 配置 (OpenAI + Anthropic), 模型成本定义
 2. 创建 lib/ai/rate-limiter.ts - Upstash 速率限制 (20 req/min per user)
 3. 创建 lib/ai/usage-tracker.ts - Token 用量 + 成本记录到数据库
 4. 创建 app/api/ai/chat/route.ts - 流式 AI 聊天 (streamText + onFinish 追踪)
 5. 创建 app/(dashboard)/[orgSlug]/ai/page.tsx - AI 聊天界面 (useChat)
 6. 创建 lib/ai/embeddings.ts - generateEmbedding + storeDocument + findSimilarDocuments (pgvector)
 7. 创建 app/api/ai/rag/route.ts - RAG 检索增强生成

 关键文件: app/api/ai/chat/route.ts, lib/ai/embeddings.ts
 验证: 发送消息, 流式响应正常, usage_tracking 表有记录

 Phase 7: 邮件系统

 目标: React Email 模板, Resend 发送

 步骤:
 1. 创建 emails/welcome.tsx - 欢迎邮件模板
 2. 创建 emails/invitation.tsx - 团队邀请模板
 3. 创建 emails/payment-receipt.tsx - 支付收据模板
 4. 创建 lib/email/index.ts - Resend 客户端 + sendEmail
 5. 创建 lib/email/templates.ts - 封装各类发送函数
 6. 集成到 Auth 回调 (注册时发送欢迎邮件)
 7. 集成到邀请流程

 关键文件: emails/*.tsx, lib/email/index.ts
 验证: 触发邀请, 检查邮箱收到邮件

 Phase 8: 营销页面

 目标: Landing page, 定价页, SEO

 步骤:
 1. 创建 app/(marketing)/layout.tsx - 营销导航栏 + Footer
 2. 创建 app/(marketing)/page.tsx - Hero + Features + CTA
 3. 完善 app/(marketing)/pricing/page.tsx - 从 PLANS 动态渲染
 4. 配置 app/layout.tsx metadata (title, description, og)
 5. 添加 Framer Motion 入场动画

 关键文件: app/(marketing)/page.tsx
 验证: 访问首页, 定价页正常渲染, Lighthouse SEO 95+

 Phase 9: 生产加固

 目标: 错误处理, 安全头, 审计日志, 测试

 步骤:
 1. 创建 lib/errors/index.ts - AppError, ValidationError, UnauthorizedError 等
 2. 创建 app/error.tsx + app/global-error.tsx
 3. 配置 next.config.js 安全头 (X-Frame-Options, CSP, etc.)
 4. 创建审计日志工具 lib/audit.ts - logAuditEvent
 5. 单元测试: actions/__tests__/*.test.ts
 6. E2E 测试: tests/e2e/auth.spec.ts, tests/e2e/billing.spec.ts
 7. 创建 .env.example, .gitignore
 8. 创建 vercel.json

 关键文件: next.config.js, lib/errors/index.ts
 验证: npm run test, npm run test:e2e, npm run build 无错误

 Phase 10: 部署

 目标: Vercel 部署, Stripe Webhook 配置, 域名

 步骤:
 1. vercel link 关联项目
 2. 添加所有环境变量到 Vercel
 3. vercel --prod 部署
 4. 更新 Stripe Webhook URL 为生产域名
 5. 更新 OAuth 回调 URL
 6. 验证 Resend 域名
 7. Lighthouse 审计: Performance 90+, Accessibility 95+

 ---
 MCP 服务器 (可选增强)

 调研发现以下 MCP 服务器可加速开发，但非必需:

 ┌────────────────┬─────────────────────────┬─────────────────┐
 │   MCP Server   │          用途           │    是否推荐     │
 ├────────────────┼─────────────────────────┼─────────────────┤
 │ Stripe MCP     │ 自然语言操作 Stripe API │ 推荐 (开发阶段) │
 ├────────────────┼─────────────────────────┼─────────────────┤
 │ Neon MCP       │ 自然语言数据库操作      │ 推荐 (开发阶段) │
 ├────────────────┼─────────────────────────┼─────────────────┤
 │ Playwright MCP │ 浏览器自动化测试        │ 可选            │
 ├────────────────┼─────────────────────────┼─────────────────┤
 │ Context7       │ 查询最新库文档          │ 已配置          │
 └────────────────┴─────────────────────────┴─────────────────┘

 这些 MCP 服务器主要在开发阶段提升效率，不影响生产部署。可在实现过程中按需安装。

 ---
 中国支付方案详情

 方案: Stripe 原生 WeChat/Alipay

 - Stripe 原生支持微信支付和支付宝，无需中国商户账号
 - 在 Checkout Session 中添加 payment_method_types: ['card', 'wechat_pay', 'alipay']
 - 自动根据用户选择展示对应支付方式

 限制与应对

 ┌──────────────────────┬──────────────────────────────┐
 │         限制         │           应对策略           │
 ├──────────────────────┼──────────────────────────────┤
 │ 不支持自动续费       │ 手动续费提醒 (邮件/站内通知) │
 ├──────────────────────┼──────────────────────────────┤
 │ 仅一次性支付         │ 预付费积分系统 or 年付方案   │
 ├──────────────────────┼──────────────────────────────┤
 │ 需要从非中国实体运营 │ 确保 Stripe 账号在支持地区   │
 └──────────────────────┴──────────────────────────────┘

 未来扩展 (如中国用户占比 >30%)

 - 直接集成微信支付 SDK (wechatpay-node-v3) + 支付宝 SDK (alipay-sdk)
 - 实现支付 Provider 抽象层 (Adapter Pattern)
 - 申请中国商户账号 (需要中国营业执照)
 - ICP 备案 + 数据本地化合规

 ---
 验证计划

 每个 Phase 完成后验证:

 1. Phase 1: npm run db:studio - 所有表存在
 2. Phase 2: OAuth 登录流程完整, 未登录访问 /dashboard 重定向
 3. Phase 3: 创建/切换组织, 邀请/移除成员, 权限拒绝生效
 4. Phase 4: Dashboard 渲染, 侧边栏导航, 暗色模式
 5. Phase 5: Stripe 测试支付, Webhook 接收, 订阅状态更新
 6. Phase 6: AI 聊天流式响应, Token 追踪, RAG 检索
 7. Phase 7: 邮件发送成功
 8. Phase 8: Landing/Pricing 页面渲染, Lighthouse 评分
 9. Phase 9: 测试通过, Build 成功, 安全头生效
 10. Phase 10: 生产环境全流程验证

 最终端到端验证:

 注册 -> 创建组织 -> 邀请成员 -> 升级订阅 -> 使用 AI 聊天 -> 管理账单 -> 退出登录

 ---
 实现方式

 使用团队并行开发:
 - Phase 1-2 串行执行 (基础依赖)
 - Phase 3-4 可并行 (多租户 + UI 独立)
 - Phase 5-7 可并行 (支付/AI/邮件 独立)
 - Phase 8-9 可并行 (营销/加固 独立)
 - Phase 10 最后串行 (部署)