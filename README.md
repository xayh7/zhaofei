# 飞行员招飞

一个无需构建工具的纯静态单页小游戏，可直接部署到 GitHub Pages。

## 项目结构

```text
飞行员招飞/
├── index.html   # GitHub Pages 入口
├── styles.css   # 页面样式
├── script.js    # 游戏逻辑
└── .nojekyll    # 禁用 Jekyll 处理
```

## 本地打开

直接双击 `index.html`，或使用任意静态文件服务器打开项目目录。

## 部署到 GitHub Pages

1. 将本目录中的全部文件上传到 GitHub 仓库根目录。
2. 打开仓库的 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**。
4. 分支选择 `main`，目录选择 `/ (root)`，然后保存。
5. 等待 GitHub 给出站点地址。

如果把本项目放在仓库的子目录中，请先将该子目录内容复制到仓库根目录，或使用 GitHub Actions 部署该子目录。
