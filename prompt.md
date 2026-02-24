创建完整的高端极简时尚电商品牌"ATELIER"的商品列表页 PLP (Web版)。
全局风格：浅色模式 (暖白 #FAFAF8)、极简奢感大留白、Cormorant Garamond 衬线标题 + Inter 正文、低饱和棕色强调 (#8B7355)、Unsplash 高质量时尚摄影图、响应式布局 (4/3/2列自适应)。

需要以下页面/模块：

1. 【顶部导航栏】 固定吸顶带毛玻璃效果，顶部深色公告栏 (可关闭)；三栏布局——左侧分类链接 (NEW/WOMEN/MEN/ACCESSORIES/SALE)、中间品牌 Logo "ATELIER"、右侧功能图标 (搜索/用户/心愿单/购物袋带角标)
2. 【面包屑 + 页面标题】 面包屑导航 "Home / Women / All Clothing"，居中大标题 "Women's Collection" (42px 衬线体)，下方品牌副标题描述
3. 【筛选排序工具栏】 左侧筛选按钮 + 已选标签 Chips (可删除)；右侧商品数量、排序下拉、网格视图切换 (2/3/4列)
4. 【商品网格 (核心)】 默认 4 列，3:4 比例产品卡片——Hover 图片放大 + 底部滑入 "QUICK ADD" 尺码条 + 心愿单图标淡入；卡片含 NEW/SALE 标签、品牌系列名、产品名、颜色圆点、价格 (支持折扣划线)；至少 12 张产品卡
5. 【加载更多】 居中描边按钮 "Load More"，Hover 变实底，下方灰字 "Showing 12 of 48 products"
6. 【编辑精选推荐】 全宽 2 列大图布局，半透明渐变遮罩叠加白色文字 + "SHOP NOW →" 链接，Hover 遮罩变深、文字上移
7. 【Newsletter 订阅】 浅米色背景 (#F5F0EB)，居中标题 "Join the ATELIER World"，邮箱输入框 + 黑底订阅按钮
8. 【深色页脚】 深色背景 (#1A1A1A)，4 列布局——品牌简介 + 社交图标、SHOP 链接列表、HELP 链接列表、ABOUT 链接列表，底部版权 + 支付图标

---

# 角色设定

你是一位拥有 10 年经验的高级 UI 工程师和电商 UX 设计专家，擅长使用 Tailwind CSS 和 React 构建极具现代感、高转化率的电商网页。你深谙 2026 年最新的设计趋势：极简奢感、大留白、微动效、高质感产品摄影与排版的融合。

# 任务目标

创建一个名为 **"ATELIER"** 的高端时尚电商品牌的 **商品列表页 (PLP - Product Listing Page)**。
ATELIER 是一个主打极简设计感的现代时尚品牌，售卖服饰、配饰与生活方式产品。
页面必须完全响应式（适配移动端和桌面端），视觉风格要求高端、现代、极简但不失温度。

# 技术栈要求

- 框架: React (Functional Components) + Next.js (App Router)
- 样式: Tailwind CSS v4 (使用任意值 arbitrary values 实现精细控制)
- 图标: Lucide React
- 字体: Inter (正文) + 可选 display 字体如 Playfair Display 或 Cormorant Garamond (标题)
- 图片: 使用 Unsplash 高质量时尚/产品占位图 (通过 URL 直接引用)

# 视觉风格 (Visual Identity)

- **主题**: 浅色模式 (Light Mode)，整体呈现干净、通透的高级感。
- **背景色**: 暖白色 (#FAFAF8) 作为页面主背景，搭配纯白 (#FFFFFF) 卡片。
- **主色调**: 深炭黑 (#1A1A1A) 用于文字和强调元素，辅以暖灰 (#6B6B6B) 和米色 (#F5F0EB) 作为过渡色。
- **强调色**: 低饱和棕色 (#8B7355) 用于 CTA 按钮和交互元素高亮，传达奢华质感。
- **质感**:
  - 极简主义，减少视觉噪音，让产品成为绝对主角。
  - 精致的卡片阴影 (shadow-sm)，微妙的边框线条 (border-gray-100)。
  - 大量留白 (Whitespace)，给用户高级的"呼吸感"。
  - 产品图片采用统一的浅灰/米色背景，保持视觉一致性。
- **布局**: 宽松的间距，12 列网格系统，内容区域最大宽度 1440px 居中。

# 页面结构与细节 (Section Breakdown)

## 1. 导航栏 (Navbar)

- 固定在顶部 (Sticky)，背景色 #FAFAF8 带微弱的 backdrop-blur。
- **顶部公告栏**: 全宽深色背景 (#1A1A1A)，白色小字 "FREE SHIPPING ON ORDERS OVER $150 | NEW ARRIVALS JUST DROPPED"，可关闭 (X 按钮)。
- **主导航**: 三栏布局
  - 左侧: 汉堡菜单图标 (移动端) + 主分类链接 "NEW" / "WOMEN" / "MEN" / "ACCESSORIES" / "SALE"（桌面端显示，字体 13px，字间距 0.1em，全大写）。
  - 中间: "ATELIER" 品牌 Logo（使用 Cormorant Garamond 字体，font-weight: 300，letter-spacing: 0.3em，font-size: 28px）。
  - 右侧: 搜索图标 (Search) + 用户图标 (User) + 心愿单图标 (Heart) + 购物袋图标 (ShoppingBag) 并显示数量角标 "2"。

## 2. 面包屑导航 + 页面标题区域

- 面包屑: "Home / Women / All Clothing"，灰色小字，带 hover 下划线效果。
- 页面标题: "Women's Collection"，使用 Cormorant Garamond 字体，font-size: 42px，font-weight: 300，居中。
- 副标题: "Curated essentials for the modern wardrobe. Timeless pieces designed to elevate your everyday."，灰色，font-size: 16px，居中，max-width: 600px。
- 整个区域上下 padding 充足 (py-16)。

## 3. 筛选与排序工具栏 (Filter Bar)

- 左侧: "筛选" 按钮 (带 SlidersHorizontal 图标) + 已选筛选标签 chips (如 "Size: M ×", "Color: Black ×")。
- 右侧: 商品数量 "Showing 48 results" + 排序下拉 "Sort by: Featured ▾" + 视图切换 (Grid 2列 / Grid 3列 / Grid 4列 图标按钮)。
- 工具栏使用细线 (border-b border-gray-200) 与下方产品网格分隔。
- 整体字体小 (text-sm)，风格低调不抢产品风头。

## 4. 商品网格 (Product Grid) - 核心区域

- 默认 4 列网格布局 (grid-cols-4)，gap-x-6 gap-y-10。
- 每个产品卡片:
  - **产品图片区域**: 
    - 宽高比 3:4 (aspect-[3/4])，overflow-hidden。
    - 图片使用 Unsplash 时尚模特/产品图，object-cover。
    - Hover 效果: 图片微微放大 (scale-105)，transition duration-500 ease-out。
    - 左上角: 标签 badge，如 "NEW" (背景黑，白字) 或 "SALE -30%" (背景红)。
    - Hover 时底部浮现 "QUICK ADD" 按钮条 (从下方滑入，translate-y 动画)，半透明黑底白字，显示可选尺码 "XS S M L XL"。
    - 右上角: 心愿单按钮 (Heart 图标)，默认半透明，hover 显现。
  - **产品信息区域** (图片下方，pt-4):
    - 品牌/系列名: "ATELIER ESSENTIALS"，text-xs，text-gray-400，uppercase，tracking-widest。
    - 产品名: "Oversized Wool Blend Coat"，text-sm，font-medium，text-gray-900。
    - 颜色选项: 2-4 个小圆点 (w-3 h-3 rounded-full)，展示可选颜色。
    - 价格: "$295.00"，text-sm，font-medium。如有折扣则原价划线 + 折扣价红色。

- 展示至少 12 个产品卡片，产品类型包含外套、毛衣、裤子、裙子、衬衫等。

## 5. 加载更多 / 分页

- 居中的 "Load More" 按钮，宽度 200px，边框样式 (border-black)，hover 时背景变黑、文字变白。
- 按钮下方: "Showing 12 of 48 products" 灰色小字。

## 6. 编辑精选推荐区域 (Editorial Section)

- 产品网格下方，全宽区域。
- 标题: "Editor's Picks"，Cormorant Garamond 字体，32px。
- 2 列布局，左右各一张大图 (aspect-[4/5])，覆盖半透明渐变遮罩。
- 图上叠加白色文字: 系列名 + "SHOP NOW →" 链接。
- Hover 效果: 遮罩变深，文字微微上移。

## 7. Newsletter 订阅区域

- 浅米色背景 (#F5F0EB)，居中布局，上下 padding 充足 (py-20)。
- 标题: "Join the ATELIER World"，Cormorant Garamond，28px。
- 副标题: "Subscribe for exclusive access to new collections, styling tips, and members-only offers."
- 输入框 + 按钮组: 邮箱输入框 (宽，圆角，border) + "SUBSCRIBE" 按钮 (黑底白字)。
- 下方小字: "By subscribing, you agree to our Privacy Policy."

## 8. 页脚 (Footer)

- 深色背景 (#1A1A1A)，白色/灰色文字。
- 4 列布局:
  - 第 1 列: "ATELIER" Logo + 品牌简介 2-3 行 + 社交媒体图标 (Instagram, Twitter/X, Pinterest, TikTok)。
  - 第 2 列: "SHOP" - 链接列表 (New Arrivals, Women, Men, Accessories, Sale)。
  - 第 3 列: "HELP" - 链接列表 (Contact Us, Shipping & Returns, Size Guide, FAQ, Track Order)。
  - 第 4 列: "ABOUT" - 链接列表 (Our Story, Sustainability, Careers, Press, Stores)。
- 底部分隔线 + 版权信息 "© 2026 ATELIER. All rights reserved." + 支付图标 (Visa, Mastercard, Amex, PayPal)。

# 交互细节 (Interactions & Micro-animations)

1. **页面加载**: 产品卡片使用 staggered fade-in-up 动画 (每张卡片延迟 50ms)，从 opacity-0 translate-y-4 到 opacity-100 translate-y-0。
2. **产品卡片 Hover**: 
   - 图片平滑放大 scale-105 (duration-500)。
   - "QUICK ADD" 尺码条从底部滑入 (translate-y-full → translate-y-0)。
   - 心愿单图标淡入。
3. **导航栏链接 Hover**: 底部下划线从左到右展开动画 (width 0 → 100%，使用 after 伪元素)。
4. **按钮 Hover**: 所有按钮有 transition-all duration-300，颜色/背景平滑过渡。
5. **滚动效果**: 导航栏在向下滚动时缩小 padding 并添加更强的阴影 (shadow-sm)。
6. **筛选标签**: 关闭 (×) 时有 scale 缩小消失动画。
7. **Load More 按钮**: 点击后显示 loading spinner 动画。
8. **图片懒加载**: 使用 Next.js Image 组件的 blur placeholder 效果。

# 图片资源说明

- 所有产品图片使用 Unsplash Source API，示例:
  - `https://images.unsplash.com/photo-xxxxxxxxx?w=600&h=800&fit=crop`
- 图标统一使用 Lucide React 的 SVG 图标组件。
- 品牌 Logo 用纯文字 + 字体样式实现，不需要额外图片资源。

# 响应式设计

- **桌面端 (≥1280px)**: 4 列产品网格，完整导航。
- **平板端 (768px-1279px)**: 3 列产品网格，导航精简。
- **移动端 (<768px)**: 2 列产品网格，汉堡菜单，简化筛选栏。

请生成完整的、可运行的代码文件。
