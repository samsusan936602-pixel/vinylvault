# VinylVault 全量修复执行提示词

复制下面整段内容到新的 Codex 对话：

---

我需要你在 `E:\web\web28` 中直接修复 VinylVault 网站的完整审核问题。

开始前必须完整阅读：

1. `E:\web\web28\AGENTS.md`
2. `E:\web\web28\docs\handoffs\2026-07-29-website-audit-fix-handoff.md`

这是实施任务，不要只重新审计或给建议。请修改代码、数据、图片和测试，并持续工作到能够通过交接文档中的“完成定义”。

项目约束：

- Next.js 14 App Router、JavaScript、Tailwind CSS、`output: 'export'`
- 保持静态导出，不引入必须依赖 Node 服务器的实现
- 当前 `src/lib/api.js` 使用 `USE_MOCK = true`
- 保持 95 个产品、285 张本地 WebP、12 个政策页面和 7 天退货政策
- 不得执行 `git clean`、`git reset --hard` 或删除无关未跟踪文件
- 修改图片前，先备份 `public/images/products/` 和 `public/data/products.json` 到 `E:\web\web28-backups\`
- 已有原 JPG 备份：`E:\web\web28-backups\vinylvault-product-jpg-20260728-233733.zip`

必须优先完成：

1. 将 Checkout 改为诚实、安全的 Demo Checkout：不收集卡号/CVV，删除 PCI DSS 等未经验证的声明，明确不会真实扣款。
2. 添加静态导出兼容的订单确认页，成功下单后显示订单号、商品、金额和配送摘要，不再跳到登录页。
3. 修复默认变体保存为 null，以及同产品不同变体无法独立更新/删除的问题；建立稳定的购物车 `itemId`。
4. 修复首页、About 和 Learn 页面全部旧 `.jpg` 引用，并让自动审计能阻止该问题再次出现。
5. 修复 390×844 下移动菜单只有一行高度的问题，补充正确的 ARIA、Escape 关闭、背景滚动锁定和焦点行为。
6. 修复移动 Shop：筛选改为折叠/抽屉，首屏看到商品；实现分页或 Load More。
7. 统一产品评分、评论数量、评论列表和 JSON-LD 数据。
8. 修复可访问性：导航图标名称、真实 label、skip link、focus-visible、reduced motion、标题层级和键盘操作。
9. 更新 robots、独立 metadata、canonical、本地 OG 图片以及 Footer/Forgot password 等 `#` 空链接。
10. 将 Next.js 从 14.2.5 升级到同系列安全补丁版本 14.2.35，并更新 lockfile。
11. 替换全部 Picsum 随机产品图。每个产品继续保留 3 张唯一、本地、语义匹配的 WebP 图片；同步修复生成/下载脚本，禁止重新生成随机风景图。

图片质量要求：

- 图片必须与产品名称和规格一致。
- 使用统一的高端黑胶配件电商摄影语言：胡桃木、深黑、暖奶油色、真实材质、柔和棚拍光。
- 禁止随机风景、无关人物、手机、公共设施、文字水印和 Picsum 占位图。
- 保持路径 `/images/products/{product-id}-{1..3}.webp`。
- 至少人工抽查每个分类 5 个产品，重点检查 `VV-001`、`VV-021`、`VV-041`、`VV-061`、`VV-081`、`VV-091`。

工作方式：

- 先检查当前 git 状态并保护用户已有改动。
- 建立清晰的实施计划，按 P0 → P1 → P2 顺序推进。
- 可以先完成不依赖图片的代码修复，再进行大批量图片工作。
- 不要因单个非阻断问题停止；继续完成其余独立工作。
- 如果产品图片来源确实需要用户作出会显著改变结果的选择，只询问这一个关键问题，同时先完成其余修复。
- 每批修改后执行有针对性的测试。
- 不要为了让检查通过而降低产品数、图片数或删除功能。
- 不要声称 WCAG、PCI 或税务法律合规；只报告已经验证的技术改进。

最终必须执行：

```powershell
cd E:\web\web28
python -m pytest scraper\tests -q
npm run verify:sitemap
npm run audit
npm run build
npm audit --omit=dev
rg -n "\.jpg|picsum\.photos" src public scraper
rg -n "\.jpg" out -g "*.html"
```

还必须用浏览器验证：

- 1440×900、390×844、360×800、768×1024
- 首页 → Shop → 搜索/筛选 → 商品 → 变体 → 购物车 → Checkout → Order Confirmation
- 空购物车、无结果、缺货商品、无确认订单、无效表单等异常状态
- 控制台和网络中不得有图片 404 或未处理错误

最终回复请包含：

- 已修复的问题，按 P0/P1/P2 汇总
- 关键修改文件
- 图片替换和抽查结果
- 测试、构建、sitemap、audit、npm audit 的实际结果
- 浏览器验证的视口和流程
- 仍未完成的真实阻塞（若有），不要把已知问题隐藏在“全部通过”之后
- 新备份路径和校验信息

在所有 P0/P1、核心回归和图片语义检查完成前，不要报告任务完成。

---
