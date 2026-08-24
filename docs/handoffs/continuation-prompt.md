# VinylVault 后续工作提示词

将以下提示词复制到全新对话框中继续工作：

---

## 提示词

我在 `E:\web\web28` 有一个 VinylVault 电商网站项目（Next.js 14.2.35 静态导出）。

### 项目背景

- 框架: Next.js 14.2.35 (App Router, `output: 'export'`)
- CSS: Tailwind CSS 3.4
- 语言: JavaScript (JSX)
- 产品: 95 个产品, 285 张本地 WebP 图片
- 完整交接文档: `docs/handoffs/2026-07-29-audit-fix-handoff.md`
- 项目说明: `AGENTS.md`

### 当前状态

代码审核修复已完成，构建通过（137/137 页面），所有自动化测试通过。有 2 个待处理项：

### 待处理项 1: npm audit 漏洞

`npm audit --omit=dev` 报告 2 个 high severity 漏洞，影响 Next.js 14.x 全系列。需要评估是否升级到 Next.js 16.x（breaking change）。

请帮我：
1. 运行 `npm audit --omit=dev` 查看当前漏洞
2. 评估这些漏洞对纯静态导出站点（`output: 'export'`，部署到 CDN）的实际风险
3. 如果决定升级到 16.x，帮我做兼容性评估和迁移
4. 升级后运行全部验证命令确保不回归

### 待处理项 2: 浏览器验证

需要在以下视口手动验证完整购物流程：
- 1440×900（桌面）
- 390×844（手机）
- 360×800（小屏）
- 768×1024（平板）

测试流程：首页 → Shop → 搜索/筛选 → 商品 → 变体 → 购物车 → Checkout → Order Confirmation

异常状态：空购物车、无结果、缺货商品、无效表单、无确认订单

请帮我：
1. 启动 dev server (`npm run dev`)
2. 检查每个视口下的布局是否正常
3. 走完完整购物流程
4. 检查控制台和网络面板有无 404 或错误
5. 如果发现问题，帮我修复

### 验证命令

每次修改后必须运行：
```bash
cd E:\web\web28
python -m pytest scraper/tests -q
npm run verify:sitemap
npm run audit
npm run build
npm audit --omit=dev
rg -n "\.jpg|picsum\.photos" src public scraper
rg -n "\.jpg" out -g "*.html"
rg -n 'href="#' src
```

### 重要约束

- 不要降低产品数、图片数或删除功能
- 不要声称 WCAG、PCI 或税务法律合规
- 不要为了让检查通过而跳过问题
- 修改前先检查 git status 保护已有改动
- 每批修改后执行有针对性的测试
- 参照 `AGENTS.md` 了解项目结构和约定
