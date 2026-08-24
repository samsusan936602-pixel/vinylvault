# VinylVault 设计优化 + 图片抓取 — 交接文档

**日期:** 2026-07-30
**项目:** VinylVault (E:\web\web28)
**Next.js:** 14.2.35
**状态:** 代码+图片已就绪，需人工浏览器验证图片匹配度

---

## 本轮完成的工作

### 1. 设计优化（已完成）

#### tailwind.config.js
- 新增配色：warm-gray (#8A7E6D)、soft-black (#1F1A14)、mink (#9B8E7E)、champagne (#E8D4A8)、deep-gold (#B8964E)
- walmut 色调微调：#4A2C1A → #3D2817（更深沉）
- deep-black 微调：#1A1410 → #15110D（更纯净）
- 新增 shadow 系统：soft / card / card-hover / gold / inset-gold
- 新增 borderRadius：xl(0.75rem) / 2xl(1rem) / 3xl(1.5rem)
- 新增动画：slide-in / shimmer
- 缓动函数升级为 cubic-bezier(0.16,1,0.3,1)

#### globals.css
- 毛玻璃效果：`.glass`（浅色）和 `.glass-dark`（深色）+ backdrop-filter
- 渐变工具类：`.gradient-gold` / `.gradient-warm` / `.gradient-dark`
- btn 圆角从默认改为 rounded-xl
- product-card hover 效果：shadow-card-hover + border-gold/40
- section-eyebrow 添加前置横线装饰
- hero-section：多层渐变背景 + 纹理叠加 + 径向光晕
- cat-card：圆角 + 图片缩放 + 渐变遮罩
- divider-gold：金色渐变分割线
- AOS 动画缓动升级
- vinyl-disc 添加 box-shadow 增强立体感
- reduced-motion 增强

#### 组件升级
- **Navbar.js**：glass/glass-dark 毛玻璃导航 + rounded-xl 图标按钮 + px-3 sm:px-6 响应式间距 + record-nav 类名
- **Hero.js**：hero-section + archive-hero 双类名
- **CategoryGrid.js**：archive-category-grid + cat-card 新卡片样式
- **BrandStory.js**：径向渐变叠加层 + shadow-card 图片框
- **Gallery.js**：shadow-soft + 渐变遮罩
- **Newsletter.js**：纹理背景 + rounded-xl 输入框

### 2. 产品图片抓取（已完成）

#### 脚本
`scraper/fetch_product_images.py` — 使用 curl + Bing Image Search

#### 流程
1. 读取 products.json
2. 每个产品用 `产品名 + 材质规格` 构建搜索词（如 "Premium Walnut Record Crate Solid Walnut Wood"）
3. 搜索 Bing Images，提取 mimg 缩略图 URL（tse*.mm.bing.net）+ murl 原始图 URL
4. 升级缩略图尺寸到 800px
5. 下载 → 中心裁剪 800×800 → WebP quality=85
6. 保存到 `public/images/products/{product-id}-{1..3}.webp`
7. 跳过已存在文件（支持断点续跑）

#### 结果
- **95/95 产品成功**，285 张 WebP 图片
- 0 张 JPG / 0 张 picsum / 0 张 unsplash
- 所有图片通过 audit 验证

### 3. 验证结果

| 命令 | 结果 |
|------|------|
| `python -m pytest scraper/tests -q` | **11 passed** |
| `npm run verify:sitemap` | **126 URLs PASS** |
| `npm run audit` | **ALL CHECKS PASSED (15/15)** |
| `npm run build` | **137/137 pages** |
| `rg "\.jpg\|picsum\|unsplash" src public` | **0** |
| `rg "\.jpg" out -g "*.html"` | **0** |
| `rg 'href="#' src` | **0** |

---

## 待人工验证

### 图片匹配度
我无法查看图片内容（模型不支持图像输入），需要你打开浏览器抽查：

**启动服务器：**
```bash
cd E:\web\web28
# 方法1: Python HTTP Server（已验证可绑定端口）
python -m http.server 3002 --directory out
# 方法2: npx serve（可能有端口绑定问题）
npx serve out -l 3002
```

**抽查清单（每个分类至少 5 个产品）：**

| 产品ID | 产品名 | 分类 | 预期图片 |
|---------|--------|------|---------|
| VV-001 | Premium Walnut Record Crate | storage | 胡桃木唱片箱 |
| VV-006 | Deluxe Vinyl Record Cabinet | storage | 唱片柜 |
| VV-011 | A-Z Alphabetical Record Dividers | storage | 唱片分隔板 |
| VV-016 | Double-Wide Record Storage Trunk | storage | 储物箱 |
| VV-019 | Minimalist Steel Record Rack | storage | 钢制唱片架 |
| VV-021 | Vinyl Cleaning Starter Kit | cleaning | 清洁套装 |
| VV-023 | Carbon Fiber Anti-Static Record Brush | cleaning | 碳纤维刷 |
| VV-027 | Stylus Care Kit with Solution | cleaning | 针头清洁套装 |
| VV-031 | Spin-Clean Record Washer System | cleaning | 清洗机 |
| VV-035 | Professional Stylus Force Gauge | cleaning | 数字秤 |
| VV-041 | Acrylic Album Display Stand | display | 亚克力展示架 |
| VV-043 | Floating Album Cover Frame | display | 相框 |
| VV-047 | Vinyl Record Clock | display | 唱片时钟 |
| VV-052 | Acrylic Easel Stand | display | 亚克力画架 |
| VV-058 | Collector's Shadow Box Frame | display | 深框 |
| VV-061 | Anti-Vibration Turntable Pads | turntable | 减震垫 |
| VV-064 | Record Weight Stabilizer | turntable | 唱片压重 |
| VV-067 | Turntable Isolation Platform | turntable | 隔震平台 |
| VV-070 | Premium RCA Audio Cables | turntable | RCA线 |
| VV-075 | Anti-Static Turntable Mat | turntable | 防静电垫 |
| VV-081 | Speaker Stand Pair | listening-room | 音箱架 |
| VV-083 | Vintage Edison Bulb String Lights | listening-room | 爱迪生灯串 |
| VV-087 | Vinyl Record Coaster Set | listening-room | 杯垫 |
| VV-089 | Media Storage Tower | listening-room | 媒体储物塔 |
| VV-090 | Acoustic Wall Panel Set | listening-room | 吸音板 |
| VV-091 | Vinyl Lover Gift Set | gifts | 礼品套装 |
| VV-093 | Starter Collector Gift Kit | gifts | 入门套装 |
| VV-095 | Holiday Vinyl Accessory Gift Pack | gifts | 节日礼包 |

**如果发现不匹配的图片：**
```bash
# 删除该产品的图片，重新抓取
del public\images\products\VV-XXX-*.webp
python scraper/fetch_product_images.py
# 脚本会跳过已有图片的产品，只重新抓取缺失的
```

### 浏览器视口测试
- 1440×900（桌面）
- 390×844（手机）
- 360×800（小屏）
- 768×1024（平板）

### 完整购物流程
首页 → Shop → 搜索/筛选 → 商品 → 变体 → 购物车 → Checkout → Order Confirmation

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

## 关键文件清单

```
tailwind.config.js                        — 新配色/阴影/圆角/动画
src/app/globals.css                       — 毛玻璃/渐变/阴影系统/hero-section
src/components/home/Hero.js               — hero-section渐变背景
src/components/home/CategoryGrid.js       — archive-category-grid + cat-card
src/components/home/BrandStory.js         — 径向渐变叠加
src/components/home/Gallery.js            — shadow-soft + 渐变遮罩
src/components/home/Newsletter.js         — 纹理背景 + 圆角输入
src/components/layout/Navbar.js           — glass毛玻璃 + rounded-xl + 响应式间距
scraper/fetch_product_images.py           — curl+Bing图片抓取脚本
public/images/products/*.webp             — 285张新图片
```

---

## 已知问题

1. **npm audit 2 high**：Next.js 14.x 全系列受影响，修复需 major 升级到 16.x
2. **图片匹配度未验证**：需人工浏览器查看
3. **npx serve 端口绑定问题**：本环境中 `npx serve` 无法绑定端口，改用 `python -m http.server`
