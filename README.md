# 小红书笔记生成 Agent（GitHub Pages）

一个可直接部署到 GitHub Pages 的纯前端页面：
- 输入 OpenAI API Key（保存在浏览器本地）
- 填写主题、人群、风格
- 一键生成可发布的小红书笔记

## 快速部署（避免 404）

> 如果你看到 `There isn't a GitHub Pages site here`，通常是 Pages 没开启或分支/来源配置错了。

### 方法 A（推荐）：GitHub Actions 自动部署

本仓库已包含 `.github/workflows/deploy-pages.yml`，推送后会自动发布。

1. 推送代码到 GitHub 仓库。
2. 仓库 `Settings` -> `Pages` -> `Build and deployment`。
3. `Source` 选择 **GitHub Actions**。
4. 等待 `Actions` 里的 `Deploy static site to GitHub Pages` 变绿。
5. 访问：

```text
https://<你的GitHub用户名>.github.io/<仓库名>/
```

### 方法 B：Branch 直接发布

1. 仓库 `Settings` -> `Pages`。
2. `Source` 选 `Deploy from a branch`。
3. Branch 选你实际推送的分支（`main` / `master` / `work`），目录 `/ (root)`。
4. 保存后等待 1~3 分钟再访问。

## 对 tim-taoxq 的直达地址说明

如果仓库名是 `test_codex`，链接是：

```text
https://tim-taoxq.github.io/test_codex/
```

如果仓库名不是 `test_codex`，就把 URL 里的仓库名替换成你的真实仓库名。

## 安全提醒

- 这是纯前端方案，API Key 会出现在浏览器请求中。
- 仅建议个人测试使用。
- 商用请改成后端代理模式。
