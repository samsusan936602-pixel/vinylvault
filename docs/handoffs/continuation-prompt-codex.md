# VinylVault 后续工作提示词（Codex 版）

将以下提示词复制到全新 Codex 对话框中：

---

我在 `E:\web\web28` 有一个 VinylVault 电商网站项目（Next.js 14.2.35 静态导出）。

## 项目背景

- 框架: Next.js 14.2.35 (App Router, `output: 'export'`)
- CSS: Tailwind CSS 3.4
- 语言: JavaScript (JSX)
- 产品: 95 个产品, 285 张本地 WebP 图片
- 完整交接文档: `docs/handoffs/2026-07-30-design-img-handoff.md`
- 项目说明: `AGENTS.md`

## 当前状态

代码审核修复 + 设计优化 + 图片抓取均已完成。构建通过（137/137 页面），11 项测试全部通过，audit 15 项全 PASS。

285 张产品图片已通过 Bing Image Search 按产品名+材质关键词抓取替换。但我无法确认图片与产品的视觉匹配度，需要你帮我验证。

## 需要你做的事情

### 1. 验证产品图片匹配度

启动静态服务器查看网站：
```bash
cd E:\web\web28
python -m http.server 3002 --directory out
```

访问 `http://localhost:3002/product/VV-001/` 等页面，检查图片是否与产品名称和规格匹配。

重点抽查：
- VV-001 (Premium Walnut Record Crate) — 应为胡桃木唱片箱
- VV-021 (Vinyl Cleaning Starter Kit) — 应为清洁套装
- VV-041 (Acrylic Album Display Stand) — 应为亚克力展示架
- VV-061 (Anti-Vibration Turntable Pads) — 应为减震垫
- VV-081 (Speaker Stand Pair) — 应为音箱架
- VV-091 (Vinyl Lover Gift Set) — 应为礼品套装

如果发现不匹配的图片，删除该产品的图片并重新抓取：
```bash
del public\images\products\VV-XXX-*.webp
python scraper/fetch_product_images.py
```

### 2. 浏览器视口测试

在以下视口测试完整购物流程：
- 1440×900（桌面）
- 390×844（手机）
- 360×800（小屏）
- 768×1024（平板）

流程：首页 → Shop → 搜索/筛选 → 商品 → 变体 → 购物车 → Checkout → Order Confirmation

异常状态：空购物车、无结果、缺货商品、无效表单、无确认订单

检查：控制台无 404、无未处理错误、网络面板无图片加载失败

### 3. npm audit 漏洞评估

`npm audit --omit=dev` 报告 2 个 high severity 漏洞，影响 Next.js 14.x 全系列。评估是否需要升级到 16.x。

### 4. 图片质量优化（可选）

如果图片匹配但质量不够高（模糊、水印、低分辨率），可以考虑：
- 修改 `scraper/fetch_product_images.py` 中的搜索词
- 提高下载分辨率（当前 800px）
- 更换图片来源

## 验证命令

每次修改后必须运行：
```bash
cd E:\web\web28
python -m pytest scraper\tests -q
npm run verify:sitemap
npm run audit
npm run build
npm audit --omit=dev
rg -n "\.jpg|picsum\.photos" src public scraper
rg -n "\.jpg" out -g "*.html"
rg -n 'href="#' src
```

## 重要约束

- 不要降低产品数、图片数或删除功能
- 不要声称 WCAG、PCI 或税务法律合规
- 不要为了让检查通过而跳过问题
- 修改前先检查 git status 保护已有改动
- 每批修改后执行有针对性的测试
- 参照 `AGENTS.md` 了解项目结构和约定
- 图片抓取脚本 `scraper/fetch_product_images.py` 使用 curl + Bing Image Search，支持断点续跑
- 静态服务器用 `python -m http.server 3002 --directory out`（npx serve 在本环境有端口绑定问题）
