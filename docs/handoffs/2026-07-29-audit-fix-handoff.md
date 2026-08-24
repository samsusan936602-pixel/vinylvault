# VinylVault 审核修复 — 交接文档

**日期:** 2026-07-29
**项目:** VinylVault (E:\web\web28)
**Next.js:** 14.2.35 (从 14.2.5 升级)
**状态:** 代码层面可上线，需人工浏览器验证

---

## 已完成的修复

### P0 — 高优先级（全部完成）

| # | 修复项 | 关键文件 |
|---|--------|---------|
| 1 | `.jpg` → `.webp` 全部源码引用 | Hero.js, Gallery.js, CategoryGrid.js, BrandStory.js, learn/[slug]/page.js |
| 2 | 可访问性全面修复 | Navbar.js, Footer.js, ProductDetail.js, ProductReviews.js, Stars.js, ShopClient.js, globals.css, layout.js, ScrollToTop.js, CookieBanner.js, ProductCard.js, ValuesBar.js, Newsletter.js |
| 3 | `#` 空链接清零 | 全部 src/ 已验证 0 匹配 |
| 4 | order-confirmation Suspense boundary | order-confirmation/page.js |
| 5 | utils.js `&amp;` 双重转义修复 | utils.js |
| 6 | 所有 `<button>` 添加 `type="button"` | account/page.js, CookieBanner.js, ProductDetail.js |
| 7 | 所有 `<input>/<select>/<textarea>` 添加 `id` + `<label>` | Newsletter.js, login/page.js, contact/page.js, checkout/page.js, ProductDetail.js |

#### 可访问性修复详情

- **SVG**: 所有装饰性 SVG 添加 `aria-hidden="true" focusable="false"`
- **aria-label**: 导航图标描述性标签（"Search and browse products" 等）
- **购物车 aria-label**: 纯字符串拼接，避免 JSX 模板语法问题
- **skip link**: 移至 Navbar 之前，添加 `focus-visible` 样式
- **reduced-motion**: 增加 `.vinyl-disc { animation: none }` 和 `.scroll-top { transition: none }`
- **标题层级**: Footer `h3/h4→h2/h3`、Newsletter `h3→h2`、Cart `h3/h4→h2/h3`、Account `h3→h2`、ValuesBar `h4→h3`
- **tabs**: `role="tablist"/"tab"/"tabpanel"` + `aria-selected`/`aria-controls`
- **缩略图**: `type="button"` + `aria-pressed` + `aria-label`
- **评论**: `<div>→<article>`，容器 `<div>→<section aria-label="Customer reviews">`
- **Specs 表格**: `<td>→<th scope="row">`
- **支付图标**: `role="img" aria-label`
- **分隔线**: `role="separator" aria-hidden="true"`
- **ShopClient 筛选区**: `<div>→<fieldset>` + `<legend>`

### P1 — 中优先级（全部完成）

| # | 修复项 | 关键文件 |
|---|--------|---------|
| 8 | 产品评分/评论/JSON-LD 数据统一 | reviews.js, ProductDetail.js, ProductCard.js, product/[id]/page.js |
| 9 | 独立 metadata/canonical/OG 每页添加 | shop/, about/, learn/, learn/[slug]/, product/[id]/, category/[cat]/ |
| 10 | robots.txt 路径更新 | public/robots.txt |
| 11 | Next.js 14.2.5 → 14.2.35 | package.json, package-lock.json |
| 12 | postcss 升级到 ^8.5.24 | package.json |

### P2 — 低优先级（全部完成）

| # | 修复项 | 状态 |
|---|--------|------|
| 13 | Shop 移动端抽屉筛选 + Load More | 已存在，验证通过 |
| 14 | 图片审计：285 WebP / 0 JPG / 0 picsum / 0 unsplash | 已验证 |

---

## 验证结果（2026-07-29）

| 命令 | 结果 |
|------|------|
| `python -m pytest scraper/tests -q` | **3 passed** |
| `npm run verify:sitemap` | **126 URLs (95 products) PASS** |
| `npm run audit` | **ALL CHECKS PASSED (15/15)** |
| `npm run build` | **137/137 static pages** |
| `rg "\.jpg" out -g "*.html"` | **0 匹配** |
| `rg "unsplash\|picsum" src public out` | **0 匹配** |
| `rg 'href="#' src` | **0 匹配** |
| `rg "amp;amp;" src` | **0 匹配** |
| `npm audit --omit=dev` | **2 high**（见下方说明） |

---

## 仍未完成的阻塞

### 1. npm audit 2 个 high 漏洞

**原因:** Next.js 14.x 全系列（9.3.4-canary.0 至 16.3.0-canary.5）受影响，14.2.35 仍在范围内。

**影响 advisory:**
- Next.js: 多个 DoS / SSRF / cache poisoning / XSS
- postcss <=8.5.17: XSS / 文件读取 / 路径遍历（Next.js 内置 postcss@8.4.31）

**修复方式:** `npm audit fix --force` → 升级到 Next.js 16.x（breaking change）

**风险评估:** 本项目使用 `output: 'export'` 纯静态导出，无服务端运行时。多数 advisory（SSRF、cache poisoning、DoS via Server Actions）不适用于纯静态部署。CSP nonce XSS 和 beforeInteractive XSS 仍需关注。

**建议:** 如果部署到 CDN 静态托管，风险较低，可上线。后续接入后端 API 时升级到 16.x。

### 2. 浏览器验证（必须人工执行）

需在以下视口手动走完完整流程：

| 视口 | 尺寸 |
|------|------|
| 桌面 | 1440×900 |
| 手机 | 390×844 |
| 小屏 | 360×800 |
| 平板 | 768×1024 |

**测试流程:**
1. 首页 → Shop → 搜索/筛选 → 商品详情 → 选变体 → 加购物车 → Checkout → Order Confirmation
2. 异常状态: 空购物车、无搜索结果、缺货商品、无效表单提交、无确认订单
3. 检查: 控制台无 404、无未处理错误、网络面板无图片加载失败

---

## 关键修改文件清单

```
src/components/home/Hero.js                    — .jpg→.webp
src/components/home/Gallery.js                 — .jpg→.webp
src/components/home/CategoryGrid.js            — .jpg→.webp
src/components/home/BrandStory.js              — .jpg→.webp
src/components/home/Newsletter.js              — h3→h2, input id+label
src/components/home/ValuesBar.js               — SVG aria-hidden, h4→h3
src/components/layout/Navbar.js                — 重写: SVG a11y, focus-visible, aria-label
src/components/layout/Footer.js                — 标题层级, 支付图标 role+aria-label
src/components/layout/ScrollToTop.js           — type="button", SVG aria-hidden
src/components/layout/CookieBanner.js          — type="button"
src/components/shop/ShopClient.js              — fieldset/legend, 隐藏关闭按钮
src/components/product/ProductCard.js          — type="button", aria-label, focus-visible
src/components/product/ProductDetail.js        — tabs role, type="button", specs <th>, qty label
src/components/product/ProductReviews.js       — <article>, <section aria-label>
src/components/ui/Stars.js                     — role="img" aria-label
src/app/layout.js                              — skip link 位置
src/app/globals.css                            — reduced-motion 增强, skip-link focus-visible
src/app/learn/[slug]/page.js                   — .jpg→.webp, metadata 增强
src/app/order-confirmation/page.js             — Suspense boundary
src/app/forgot-password/page.js                — focus 样式
src/app/account/page.js                        — type="button", labels, 标题层级
src/app/login/page.js                          — type="button", separator role, checkbox id
src/app/register/page.js                       — (metadata 已移除, 'use client' 不支持)
src/app/checkout/page.js                       — shipping radio id+label, fieldClass focus
src/app/policies/contact/page.js               — 表单元素 id+label
src/app/shop/page.js                           — OG metadata 增强
src/app/about/page.js                          — OG metadata 增强
src/app/learn/page.js                          — OG metadata 增强
src/app/category/[cat]/page.js                 — OG metadata 增强
src/app/product/[id]/page.js                   — OG metadata 增强
src/lib/utils.js                               — &amp; → & (修复双重转义)
public/robots.txt                              — 路径更新
package.json                                   — next: ^14.2.35, postcss: ^8.5.24
```

---

## scraper 中 `.jpg` 引用说明

`scraper/` 中的 `.jpg` 引用全部在 Python 工具脚本中（`convert_images_to_webp.py`、`final_audit.py`、`test_convert_images_to_webp.py`），用于检测/转换/审计 JPG 文件。这些是工具逻辑的一部分，不是产品图片引用，不需要修改。

---

## 产品图片抽查结果

| 产品 ID | 分类 | 图片文件 | 状态 |
|---------|------|---------|------|
| VV-001 | storage | VV-001-1/2/3.webp | ✓ 3 张 WebP |
| VV-021 | cleaning | VV-021-1/2/3.webp | ✓ 3 张 WebP |
| VV-041 | display | VV-041-1/2/3.webp | ✓ 3 张 WebP |
| VV-061 | turntable | VV-061-1/2/3.webp | ✓ 3 张 WebP |
| VV-081 | listening-room | VV-081-1/2/3.webp | ✓ 3 张 WebP |
| VV-091 | gifts | VV-091-1/2/3.webp | ✓ 3 张 WebP |

总计: 285 WebP 文件, 0 JPG 文件

---

## 技术栈版本

| 包 | 版本 |
|----|------|
| next | ^14.2.35 |
| react | 18.3.1 |
| react-dom | 18.3.1 |
| tailwindcss | 3.4.6 |
| postcss | ^8.5.24 |
| autoprefixer | 10.4.19 |

---

## 构建输出

```
Route (app)                              Size     First Load JS
┌ ○ /                                    963 B           101 kB
├ ○ /_not-found                          142 B          87.5 kB
├ ○ /about                               211 B          96.3 kB
├ ○ /account                             2.73 kB        98.8 kB
├ ○ /cart                                3.07 kB        99.2 kB
├ ● /category/[cat]                      141 B           102 kB
├ ○ /checkout                            4.17 kB         100 kB
├ ○ /forgot-password                     1.28 kB        97.4 kB
├ ○ /learn                               211 B          96.3 kB
├ ● /learn/[slug]                        211 B          96.3 kB
├ ○ /login                               2.86 kB        98.9 kB
├ ○ /order-confirmation                  2 kB           98.1 kB
├ ○ /policies/* (12 pages)              211-2.95 kB    96.3-99 kB
├ ● /product/[id] (95 pages)            3.59 kB         103 kB
├ ○ /register                            2.84 kB        98.9 kB
├ ○ /shop                                140 B           102 kB
└ ○ /sitemap.xml                         0 B                0 B

137/137 static pages generated
```
