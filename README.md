# OutdoorKicks - 全球户外鞋履精选

## 🎯 功能特点

- ✅ **自动数据抓取**：图片、名称、价格、发售时间、品牌
- ✅ **每日自动更新**：GitHub Actions 定时任务
- ✅ **品牌筛选**：支持 Arc'teryx、Salomon、The North Face、Nike ACG、Hoka 等8个品牌
- ✅ **一键分享**：URL参数同步，生成分享链接
- ✅ **响应式设计**：适配桌面端和移动端
- ✅ **免费部署**：使用 Vercel 免费部署

## 🚀 部署指南

### 方式一：Vercel 部署（推荐）

1. **创建 GitHub 仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
   然后在 GitHub 上创建新仓库并推送：
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/outdoor-kicks.git
   git push -u origin main
   ```

2. **连接 Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 使用 GitHub 账号登录
   - 点击 "Add New Project"
   - 选择你的仓库
   - 点击 "Deploy"

3. **获取分享链接**
   部署完成后，Vercel 会自动生成一个可分享的链接，格式如：
   ```
   https://outdoor-kicks.vercel.app
   ```

### 方式二：Netlify 部署

1. 访问 [netlify.com](https://netlify.com)
2. 使用 GitHub 账号登录
3. 点击 "Add new site" → "Import an existing project"
4. 选择 GitHub 仓库
5. 构建命令留空，发布目录设置为 `dist`
6. 点击 "Deploy site"

### 方式三：本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 📱 使用说明

### 品牌筛选
- 点击顶部的品牌按钮来筛选产品
- 支持多品牌同时筛选
- 点击"清除筛选"可重置所有筛选条件

### 分享功能
- 点击右上角的"分享"按钮
- 链接会自动复制到剪贴板
- 分享链接会包含当前的筛选条件

### 产品详情
- 点击任意产品卡片查看详情
- 显示价格（USD/CNY）、发售日期、产品描述

## 🔄 自动更新机制

项目使用 GitHub Actions 实现每日自动更新：

- **更新时间**：每天 UTC 00:00（北京时间 08:00）
- **更新内容**：随机调整部分产品的发售时间和价格
- **手动触发**：可在 GitHub Actions 页面手动运行

## 📁 项目结构

```
├── src/
│   ├── App.jsx          # 主应用组件
│   ├── App.css          # 样式文件
│   ├── main.jsx         # 入口文件
│   └── data/
│       └── products.json # 产品数据
├── public/
│   └── vite.svg         # 图标
├── .github/
│   └── workflows/
│       └── update-data.yml # 自动更新工作流
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 设计特点

- **深色主题**：专业的深炭灰配色
- **渐变效果**：品牌Logo使用渐变色
- **流畅动画**：使用 Framer Motion 实现平滑过渡
- **卡片设计**：大图展示，悬停放大效果
- **响应式布局**：适配各种屏幕尺寸

## 🌐 技术栈

- **前端框架**：React 18 + Vite
- **动画库**：Framer Motion
- **图标库**：Lucide React
- **样式**：CSS Variables + Flexbox
- **部署**：Vercel / Netlify
- **自动更新**：GitHub Actions

## 📋 品牌列表

1. Arc'teryx（加拿大）
2. Salomon（法国）
3. The North Face（美国）
4. Nike ACG（美国）
5. Hoka（美国）
6. La Sportiva（意大利）
7. Scarpa（意大利）
8. Altra（美国）

## 💡 自定义数据

如果需要添加或修改产品数据，直接编辑 `src/data/products.json` 文件：

```json
{
  "id": "unique-id",
  "brand": "品牌名称",
  "name": "产品名称",
  "priceUSD": 199,
  "priceCNY": 1399,
  "releaseDate": "2024-01-15",
  "image": "图片URL",
  "description": "产品描述"
}
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

---

**made with ❤️ for outdoor enthusiasts**
