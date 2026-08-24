# VinylVault 网站审核修复交接文档

> 交接日期：2026-07-29  
> 项目目录：`E:\web\web28`  
> 技术栈：Next.js 14.2.5 App Router、Tailwind CSS 3.4、JavaScript、静态导出  
> 当前模式：`src/lib/api.js` 中 `USE_MOCK = true`

## 1. 交接目标

在不破坏现有 95 个产品、285 张本地图片、126 条 sitemap URL、购物车、库存、评论、政策页和静态导出的前提下，修复网站审核中发现的发布阻断问题、购物流程错误、移动端问题、可访问性、SEO 和依赖风险。

本轮需要直接实施并验证修复，不是再次只做问题分析。

## 2. 开始前必须阅读

1. `E:\web\web28\AGENTS.md`
2. 本交接文档
3. `E:\web\web28\docs\prompts\2026-07-29-website-audit-fix-prompt.md`

## 3. 当前已验证基线

| 检查项 | 当前结果 |
|---|---:|
| `npm run build` | 通过，135/135 静态页面 |
| `npm run verify:sitemap` | 通过，126 URL，其中 95 个产品 URL |
| 本地抓取全部 sitemap URL | 126/126 返回 HTTP 200 |
| `npm run audit` | 通过，但检查范围不足，见下文 |
| `python -m pytest scraper\tests -q` | 3 passed |
| 产品数据 | 95 个产品 |
| 产品图片 | 285 个 WebP，路径存在且可解码 |
| 图片体积 | 合计约 19.46 MB，平均约 70 KB |
| 根目录旧 HTML | 已删除 |

重要：当前 `npm run audit` 只验证文件数量、WebP 解码、JSON 引用、sitemap 和根 HTML 等机械条件，无法发现图片内容错误、硬编码旧扩展名、结账逻辑、移动布局、无障碍名称和虚假支付文案。

## 4. 文件与数据安全

### 4.1 JPG 备份

- 备份文件：`E:\web\web28-backups\vinylvault-product-jpg-20260728-233733.zip`
- SHA-256：`e83de1a0f4a73804e0b9673d7f9a13aadc71bf0fe3cdc9e9bca84bf0585bd9c5`

### 4.2 Git 状态注意事项

仓库基线包含大量用户原有的未跟踪文件。不得执行：

- `git clean`
- `git reset --hard`
- 针对整个仓库的 `git checkout --`
- 未核对目标的递归删除
- 将所有未跟踪文件一次性加入提交

只修改本交接任务涉及的文件，并保留所有无关改动。

### 4.3 图片替换前的额外备份

在替换现有 WebP 前，先将以下目录制作时间戳备份：

```text
E:\web\web28\public\images\products
E:\web\web28\public\data\products.json
```

备份应放在 `E:\web\web28-backups\`，不要放入项目仓库。

## 5. 发布阻断问题（P0）

### P0-1：结账未填写支付信息也能成功下单

实测过程：

1. 加入商品。
2. 填写联系人和配送地址。
3. 银行卡号、有效期、CVV 全部留空。
4. 勾选条款后点击 Place Order。
5. mock 订单成功写入 `vv_orders`，购物车被清空。

根因：

- `src/app/checkout/page.js` 的支付字段没有 `required`。
- `handleSubmit` 创建订单时完全忽略支付字段。
- 页面仍显示 `Secure SSL encrypted checkout. PCI DSS compliant.`。

由于当前没有真实支付后端，推荐修复方案：

1. 不收集银行卡号、有效期或 CVV。
2. 将支付区替换为明确的 “Demo Checkout / No real payment will be processed” 模式。
3. 删除 PCI DSS、SSL 安全支付等无法证明的声明。
4. 真实支付应留给后续 Stripe/PayPal 集成，不能用普通输入框模拟生产支付。
5. 下单成功后进入明确的订单确认页，而不是直接进入账户页。

验收：

- 页面不再出现收集真实卡号/CVV 的普通输入框。
- 页面明确标识演示订单不会扣款。
- 不再出现未经验证的 PCI DSS 合规声明。
- 创建 mock 订单后展示订单编号、金额、配送摘要和继续购物入口。

### P0-2：商品图片与商品完全不匹配

当前 285 张图片虽然都是有效 WebP，但来源是 `picsum.photos` 随机图片。示例：

- Premium Walnut Record Crate 显示海边栈桥。
- Handcrafted Vinyl Storage Box 显示红色公共设施箱。
- Modular Record Organizer 显示手机和桌面。

`scraper/download_images.py` 的文件头和下载 URL 明确说明使用 Picsum 随机种子。

要求：

1. 不得继续使用随机风景或无关图库图片作为商品图。
2. 每个产品保留 3 张唯一、本地化、WebP 图片。
3. 图片必须在产品类别和语义上匹配，例如唱片箱、清洁刷、唱片展示架、转盘垫、音箱架等。
4. 路径继续使用 `/images/products/{product-id}-{1..3}.webp`，避免大范围重构。
5. 保持 95 个产品、285 个唯一引用和文件完整性。
6. 更新图片生成/下载脚本，确保以后重新生成时不会恢复成 Picsum 随机图。
7. 如果通过生成式图片完成，保持统一的高端电商摄影语言：暖色胡桃木、深黑、奶油色背景、柔和棚拍光、真实材质、无文字水印。

验收：

- 人工抽查每个分类至少 5 个产品，图片和产品名称/规格一致。
- 重点抽查 `VV-001`、`VV-021`、`VV-041`、`VV-061`、`VV-081`、`VV-091`。
- 285 个引用全部是 WebP、本地文件且唯一。
- 禁止存在 Picsum URL、随机占位图或明显无关图片。

## 6. 高优先级问题（P1）

### P1-1：构建产物仍有 36 个 JPG 引用

影响 12 个 HTML 页面：

- 首页
- About
- Learn 列表页
- 9 个 Learn 文章页

主要位置：

- `src/components/home/Hero.js`
- `src/components/home/CategoryGrid.js`
- `src/components/home/BrandStory.js`
- `src/components/home/Gallery.js`
- `src/app/about/page.js`
- `src/app/learn/page.js`
- `src/app/learn/[slug]/page.js`

要求：

- 更新为存在的 WebP 路径。
- 将“禁止构建产物出现 `.jpg` 产品图片引用”加入自动审计。

验收命令示例：

```powershell
rg -n "\.jpg" src public
rg -n "\.jpg" out -g "*.html"
```

两个检查均不得出现产品图片 JPG 引用。

### P1-2：移动菜单只有约一行可视高度

文件：`src/components/layout/Navbar.js`

当前移动菜单是带 `backdrop-filter` 的固定导航内部的另一个 `position: fixed` 元素，实际被压缩在导航栏区域，只显示 Home，其余内容藏在狭小滚动区。

要求：

- 菜单覆盖导航下方至视口底部。
- 菜单打开后可直接看到主要导航项，不出现嵌套的窄滚动条。
- 打开菜单时锁定页面背景滚动。
- Escape 可关闭。
- 路由切换后关闭。
- 按钮具有 `aria-label`、`aria-expanded`、`aria-controls`。
- 键盘焦点不得落到遮罩后的页面内容。

验收视口：

- 390×844
- 360×800
- 768×1024

### P1-3：默认变体视觉选中但订单记录为 null

文件：`src/components/product/ProductDetail.js`

当前状态初始化为 `{}`，但样式默认高亮第一个选项；用户不主动点击时，购物车保存 `variant: null`。

要求：

- 初始化每个变体为第一个有效选项，或在加入购物车前显式补齐默认值。
- 购物车、结账摘要和订单记录显示真实选项，例如 `Wood Finish: Walnut`。

### P1-4：同商品不同变体的购物车操作互相干扰

文件：

- `src/lib/api.js`
- `src/context/CartContext.js`
- `src/app/cart/page.js`

当前行为：

- 添加时按 `productId + variant` 区分。
- 更新时仅按 `productId` 找第一项。
- 删除时会删除同一 `productId` 的全部变体。
- React key 也只使用 `productId`。

要求：

- 为购物车项目建立稳定的 `itemId`，推荐由 `productId + canonical variant signature` 生成。
- add/update/remove、React key、结账项目都统一使用 `itemId`。
- 两个不同变体可以独立增减和删除。

### P1-5：下单后没有确认页

当前创建订单后跳转 `/account`，未登录用户会看到登录页。

要求：

- 添加静态导出兼容的 `/order-confirmation/` Client 页面。
- 通过 sessionStorage/localStorage 读取最后一次 mock 订单，不把敏感数据写入 URL。
- 显示订单号、日期、商品、金额、配送地址摘要、订单状态和继续购物按钮。
- 刷新后仍能显示最近一次订单。
- 没有订单时显示安全的空状态并返回 Shop。

### P1-6：Next.js 依赖存在已知漏洞

当前：

- Next.js：14.2.5
- `npm audit --omit=dev`：1 critical、1 high
- npm 建议可在同一 14.2 系列升级至 14.2.35

注意：纯静态部署降低了部分服务端漏洞的运行时暴露，但构建依赖仍应升级。

要求：

- 优先升级至 Next.js 14.2.35，避免在本轮跨大版本。
- 同步更新 `package-lock.json`。
- 重新执行 build、测试和 npm audit。

## 7. 中优先级问题（P2）

### P2-1：评论摘要数据冲突

详情顶部显示产品 JSON 中的评分和评论数，例如 `4.6 (102 reviews)`；评论区域由 4 条统一 mock 评论计算成 `4.8 / 4 reviews`。

要求：

- 页面只能有一个可信评分来源。
- JSON-LD 的 `aggregateRating` 必须与页面可见摘要一致。
- 如果只展示 4 条样例，应标记为 “Featured reviews”，不要把 4 条样例伪装成完整分布。
- 不要让 95 个不同产品显示完全相同、语义不匹配的评论内容。

### P2-2：移动 Shop 首屏看不到商品

390×844 下，Hero 后是完整分类列表和价格输入，商品卡片位于较深位置。

要求：

- 移动端使用 Filter 按钮打开抽屉/折叠区。
- 默认首屏应看到结果数、排序和至少部分第一张商品卡片。
- 筛选开启时显示已选条件和 Clear filters。

### P2-3：Shop 一次渲染 95 个商品

当前 `out/shop/index.html` 约 257 KB，所有 95 张卡片一次进入 DOM。

要求：

- 实现分页或 Load More。
- 保留筛选、排序状态。
- 无结果时保留清晰的清除筛选入口。

### P2-4：搜索图标没有搜索功能

Navbar 搜索图标只链接 `/shop`。

要求：

- 实现可访问的搜索输入/搜索弹层，并将查询同步到 Shop；或在功能完成前移除搜索图标。
- 不得保留看似可搜索、实际只是跳转的控件。

### P2-5：表单和导航可访问性不足

已发现：

- 搜索、账户、购物车图标没有 accessible name。
- 移动菜单按钮没有 accessible name。
- Checkout、Contact、Newsletter、Shop 筛选等大量字段只有 placeholder。
- 没有 Skip to main content。
- 没有 `prefers-reduced-motion` 处理。
- 部分标题级别从 H1 跳到 H3/H4。
- Checkbox/radio 点击目标偏小。

要求：

- 为所有图标按钮/链接添加准确的 `aria-label`。
- 使用真实 `<label htmlFor>`，placeholder 只作示例。
- 添加 skip link 和可聚焦的 `main` 目标。
- 为旋转唱片、AOS 和 hover/transition 添加 reduced-motion 回退。
- 修正标题层级。
- 保留清晰的 `:focus-visible` 样式。
- 执行键盘 Tab、Enter、Space、Escape 流程测试。

### P2-6：SEO 和 robots

问题：

- `public/robots.txt` 仍屏蔽 `/cart.html`、`/checkout.html` 等旧路径。
- Cart、Checkout、Login、Register、Account、Contact 共用首页标题。
- 缺少统一 canonical 配置。
- OG 图片仍依赖远程 Unsplash。

要求：

- 将 robots 更新为当前无扩展名路由。
- 继续阻止购物车、结账、账户和认证页进入搜索索引。
- 为客户端页面通过相邻 `layout.js` 或 Server wrapper 添加独立 metadata。
- 为公开页面增加 canonical。
- 将 OG 图片本地化并使用绝对生产 URL。

### P2-7：空链接和未完成控件

问题：

- Footer 的 Instagram、Facebook、YouTube、Pinterest 都指向 `#`。
- Forgot password 指向 `#`。
- Google/Apple 登录按钮仅显示 coming soon。

要求：

- 有真实 URL 时填写真实 URL。
- 没有实现时隐藏控件，或使用明确的禁用/Coming soon 状态，不得使用 `href="#"`。

### P2-8：税费显示时机

Cart 在用户提供配送地址前固定显示 `Tax (CO) 2.9%`。

要求：

- Mock 阶段应明确说明税费为估算值，或在取得配送州后再计算。
- 不要在没有地址信息时呈现为最终税额。
- 实际税务规则需要后端税务服务或专业确认，本轮不要宣称法律合规。

## 8. 推荐实施顺序

1. 建立 WebP 和 products.json 备份。
2. 修复 Checkout demo 模式、确认页和虚假支付声明。
3. 修复变体初始化、购物车 `itemId` 和多变体操作。
4. 修复所有硬编码 JPG，增强静态资源审计。
5. 修复移动菜单。
6. 修复移动 Shop 筛选和分页/Load More。
7. 修复评分/评论数据一致性。
8. 完成表单 label、ARIA、skip link、reduced motion 和标题层级。
9. 更新 robots、metadata、canonical、OG 图片和空链接。
10. 升级 Next.js 14.2.35。
11. 替换/生成全部语义匹配的产品图片，并更新生成脚本。
12. 执行完整回归和人工截图检查。

图片替换工作量最大，可与代码修复并行，但正式上线前必须完成。

## 9. 必须新增或增强的自动化检查

至少覆盖：

1. `products.json` 恰好 95 个产品、285 个唯一 WebP 引用。
2. 所有引用文件存在且可以解码。
3. `src` 和构建 HTML 中不存在产品 `.jpg` 引用。
4. `src`、JSON 和脚本中不存在 `picsum.photos`。
5. sitemap 恰好包含 95 个产品 URL。
6. robots 使用当前无扩展名路由。
7. 默认变体加入购物车时不会变成 null。
8. 同产品不同变体拥有不同 `itemId`，可独立更新和删除。
9. Checkout 不包含卡号/CVV 普通输入框或未经验证的 PCI 文案。
10. 订单确认页在有订单、无订单两种状态下均正常。
11. 关键页面不存在无名称的导航图标。
12. 生产构建全部通过。

## 10. 最终验收命令

```powershell
cd E:\web\web28
npm install
python -m pytest scraper\tests -q
npm run verify:sitemap
npm run audit
npm run build
npm audit --omit=dev
```

补充静态检查：

```powershell
rg -n "\.jpg|picsum\.photos" src public scraper
rg -n "\.jpg" out -g "*.html"
```

补充浏览器检查：

- 桌面：1440×900
- 手机：390×844、360×800
- 平板：768×1024
- 路径：首页 → Shop → 筛选/搜索 → 产品 → 选择变体 → 购物车 → Checkout → Order Confirmation
- 异常状态：无搜索结果、缺少订单确认数据、空购物车、缺货产品、无效表单
- 检查控制台和网络请求，不得有资源 404 或未处理异常

## 11. 完成定义

只有满足以下所有条件才能报告完成：

- P0、P1 全部修复。
- P2 中的交互、无障碍和 SEO 项完成或明确记录剩余阻塞。
- 285 张图片全部语义匹配、WebP、本地化并经过分类抽查。
- 核心购物流程在桌面和移动端通过。
- 无图片 404。
- 无空支付信息下单和虚假 PCI 声明。
- 默认及多变体购物车行为正确。
- 下单后出现订单确认页。
- 构建、测试、sitemap 和增强后的 audit 全部通过。
- `npm audit` 风险显著降低，并记录纯静态部署下的剩余风险。
- 未破坏 12 个政策页面和 7 天退货政策一致性。

## 12. 审核证据

审核截图目录：

```text
C:\Users\app\.codex\visualizations\2026\07\28\019fa78e-dd15-7262-8ea3-7c53bdfbeb27\vinylvault-audit-2026-07-29
```

重点截图：

- `02-shop-desktop.png`：商品图与名称不匹配
- `03-product-desktop.png`：产品详情图错误
- `05-login-desktop.png`：Checkout 页面
- `06-checkout-no-card-accepted.png`：下单后进入登录页
- `08-mobile-menu.png`：移动菜单高度异常
- `09-shop-mobile.png`：移动端筛选占据首屏
- `11-home-broken-category-images.png`：首页分类 JPG 404

这些截图仅是当前状态证据。修复后必须重新截图，不得将旧截图当作验收结果。
