# 艾博晟 AIBES GitHub Pages

基于 [Astro](https://astro.build) 构建的 GitHub Profile / GitHub Pages 落地页，用于展示 **艾博晟（AIBES, AI Business Enablement Strategy）** 的个人 IP、战略定位与社交媒体连接。

## 在线访问

- GitHub Pages: `https://aibes-arch.github.io`
- 官方网站: [aibes.cn](https://aibes.cn)
- 全平台 ID: `aibes` / `aibes.arch` / `aibes_arch`

## 品牌色

- 主色：`#9214E0`（RGB: 146, 20, 224）
- 辅助色：`#785736`

## 技术栈

- [Astro](https://astro.build) v5
- 纯静态输出（`output: 'static'`）
- CSS 自定义属性 + 响应式布局
- GitHub Actions 自动部署到 GitHub Pages

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建
npm run build

# 预览构建结果
npm run preview
```

## 目录结构

```
.
├── .github/workflows/deploy.yml  # GitHub Pages 自动部署
├── public/
│   └── favicon.svg               # 站点图标
├── src/
│   ├── layouts/
│   │   └── Layout.astro          # 页面布局
│   └── pages/
│       └── index.astro           # 首页
├── astro.config.mjs              # Astro 配置
├── package.json
└── tsconfig.json
```

## 部署

仓库已配置 `.github/workflows/deploy.yml`，向 `main` 或 `master` 分支推送代码后将自动构建并部署到 GitHub Pages。

## 关于艾博晟

AIBES 代表 **AI Business Enablement Strategy**，聚焦四大方向：

- **Architecture** 架构
- **Research** 研究
- **Consulting** 咨询
- **Horizon** 前瞻

创始人：**崔驰坤（Cui, Richard Chikun）**
