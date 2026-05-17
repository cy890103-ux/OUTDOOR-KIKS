# Vercel 部署指南

## 🚀 快速部署到 Vercel（只需3步）

### 步骤 1：创建 GitHub 仓库

打开终端，进入项目目录：

```bash
cd /Users/ye/Desktop/TREA
```

初始化 Git（如果还没有）：

```bash
git init
git add .
git commit -m "Initial commit: OutdoorKicks 户外鞋履展示网站"
```

创建 GitHub 仓库并推送代码：

```bash
# 替换 YOUR_USERNAME 为你的 GitHub 用户名
# 替换 YOUR_REPO_NAME 为仓库名称，例如 outdoor-kicks

git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 步骤 2：连接 Vercel

1. 打开浏览器，访问 **[vercel.com](https://vercel.com)**
2. 点击右上角的 **"Log In"** 按钮
3. 选择 **"Continue with GitHub"**（使用 GitHub 账号登录）
4. 授权 Vercel 访问你的 GitHub 账户

### 步骤 3：一键部署

1. 登录后，点击 **"Add New..."** 按钮
2. 选择 **"Project"**
3. 在列表中找到并选择你的 **outdoor-kicks** 仓库
4. Vercel 会自动检测到这是一个 Vite + React 项目
5. 保持默认设置不变
6. 点击 **"Deploy"** 按钮

等待 1-2 分钟，部署完成后，你会看到一个绿色的 ✅ 标志！

## 🌐 获取你的分享链接

部署成功后，Vercel 会生成一个永久链接，格式如下：

```
https://outdoor-kicks.vercel.app
```

这就是你的网站链接，可以直接分享给任何人！

## ⚙️ 自定义域名（可选）

如果你想要一个更好记的域名：

1. 在 Vercel 项目页面，点击 **"Settings"**
2. 找到 **"Domains"** 部分
3. 输入你想要的域名（例如：`shoes.yourname.com`）
4. 按照提示在域名服务商处添加 DNS 记录
5. Vercel 会自动申请 SSL 证书

## 📊 查看部署状态和日志

1. 在 Vercel Dashboard 中点击你的项目
2. 点击 **"Deployments"** 标签
3. 可以看到每次部署的历史记录
4. 点击任意部署可以看到详细日志

## 🔄 自动重新部署

当你向 GitHub 推送新代码时，Vercel 会自动检测并重新部署。

手动触发部署：
1. 在 Vercel 项目页面
2. 点击 **"Deployments"** 标签
3. 点击右上角的 **"Redeploy"** 按钮

## 🔍 验证部署成功

部署完成后，访问你的 Vercel 链接，检查：

- ✅ 网站是否正常加载
- ✅ 产品图片是否显示
- ✅ 品牌筛选是否正常工作
- ✅ 分享功能是否正常
- ✅ 移动端显示是否正常

## 🆘 常见问题

### Q: 部署失败怎么办？
A: 检查 GitHub Actions 日志，常见问题包括：
- 数据文件格式错误
- 依赖安装失败
- 构建命令错误

### Q: 如何更新网站内容？
A: 修改 `src/data/products.json` 文件，然后推送到 GitHub，Vercel 会自动重新部署。

### Q: 可以禁用自动更新吗？
A: 可以，在 GitHub 仓库的 Settings → Actions 中禁用 workflows。

### Q: Vercel 免费套餐有什么限制？
A: Vercel Hobby 套餐：
- 100GB 带宽/月
- 100 小时构建时间/月
- 无限项目
- 无限部署

## 📝 快速检查清单

在开始部署前，确保：

- [ ] 已有 GitHub 账号
- [ ] 已登录 Vercel
- [ ] 代码已推送到 GitHub
- [ ] GitHub 仓库是公开的（或 Vercel 已获得访问权限）

## 🎉 完成后

恭喜！你的网站现在已经上线了！

你可以：
- 分享网站链接给朋友
- 在社交媒体上分享
- 发送给户外运动爱好者群组
- 标记喜欢的品牌

网站会每天自动更新数据，无需任何人工干预！

---

**有问题？**
查看 Vercel 官方文档：https://vercel.com/docs
或者提交 GitHub Issue 获取帮助。
