# VinylVault WebP、动态 Sitemap 与旧 HTML 清理设计

## 目标

在不丢失原始商品图片的前提下，将 285 张商品 JPG 切换为 WebP；让 Next.js 在构建时从现有数据源生成完整 sitemap；删除已被 App Router 替代的根目录旧 HTML。

## 图片备份与转换

- 转换前在 `E:\web\web28-backups\` 创建带时间戳的 ZIP，包含：
  - `public/images/products/` 下全部 285 张 JPG；
  - 转换前的 `public/data/products.json`；
  - 每个备份文件的 SHA-256 清单。
- 备份必须通过 ZIP CRC 测试、286 个源文件计数检查（285 张 JPG + 1 份 JSON；另含 1 份校验清单）以及压缩包 SHA-256 计算，之后才允许删除 JPG。
- 新增可重复运行的 Python/Pillow 转换脚本。转换参数固定为 WebP quality 82、method 6，保持 800×800 尺寸并使用 RGB/RGBA 色彩模式。
- 先在临时目录生成并验证 285 张 WebP；全部文件可解码、尺寸正确、名称唯一且数量匹配后，再复制到 `public/images/products/`。
- 将 `products.json` 中 285 个 `.jpg` 路径替换为同名 `.webp` 路径。确认每个引用均存在后，删除 `public/images/products/` 中的旧 JPG。
- 更新 `AGENTS.md` 与审计脚本，使文档、再生成流程和检查逻辑以 `public/data`、`public/images/products` 和 WebP 为准。

## 动态 Sitemap

- 新增 `src/app/sitemap.js`，使用 Next.js App Router metadata route，在静态导出构建时生成 `sitemap.xml`。
- URL 基址读取 `COMPANY.website`，避免重复维护域名。
- sitemap 共生成 126 个可索引 URL：
  - 首页、商店、关于、学习中心：4；
  - 分类：6，来自 `CATEGORIES`；
  - 政策：12，来自 `POLICY_PAGES`；
  - 学习文章：9，来自 `LEARN_ARTICLES`；
  - 产品：95，来自 `products.json`。
- 排除 `/cart`、`/checkout`、`/login`、`/register`、`/account` 和 404。
- 保留有意义的 `changeFrequency` 与 `priority`，不生成每次构建都会变化的虚假 `lastModified`。
- 删除 `public/sitemap.xml` 和项目根目录的旧 `sitemap.xml`，确保 metadata route 是唯一来源；`public/robots.txt` 继续指向 `https://vinylvault.com/sitemap.xml`。

## 旧 HTML 清理

- 仅删除项目根目录下这 13 个旧文件：
  - `404.html`
  - `about.html`
  - `account.html`
  - `cart.html`
  - `category.html`
  - `checkout.html`
  - `index.html`
  - `learn-article.html`
  - `learn.html`
  - `login.html`
  - `product.html`
  - `register.html`
  - `shop.html`
- 本次不删除 `policies/` 下的旧政策 HTML，也不删除根目录旧 `assets/`、`data/`、`robots.txt`，避免扩大用户指定的清理范围。

## 验证与失败处理

- 转换前验证：95 个产品、285 个唯一图片引用、285 张有效 JPG，均为 800×800。
- 转换后验证：285 张有效 WebP、0 个商品 JPG、285 个 JSON 引用全部存在且无 `.jpg` 引用。
- sitemap 验证：构建产物 `out/sitemap.xml` 含 126 个唯一 URL、全部 95 个产品 URL、无 `.html` URL和被排除路由。
- 清理验证：项目根目录无 `.html` 文件，`policies/` 内容保持不变。
- 最终运行项目审计脚本与 `npm run build`。任一图片生成或验证失败时，不更新 JSON、不删除 JPG；备份始终保留在仓库外。
