# 小红书笔记生成 Agent（GitHub Pages）

一个可以直接部署到 GitHub Pages 的纯前端页面：
- 你输入 OpenAI API Key（保存在浏览器本地）
- 你填写主题、人群、风格
- 一键生成可发布的小红书笔记

## 本地运行

直接双击 `index.html` 即可，或者用任意静态服务器启动。

## 发布到 GitHub Pages

1. 新建仓库，把本目录文件推上去。
2. GitHub 仓库 `Settings` -> `Pages`。
3. Source 选择 `Deploy from a branch`。
4. Branch 选择 `main`，Folder 选择 `/ (root)`。
5. 等 1-3 分钟，访问：

```text
https://<你的GitHub用户名>.github.io/<仓库名>/
```

## 安全提醒

- 这是纯前端方案，API Key 会出现在浏览器请求中。
- 仅建议你个人测试使用。
- 如果要商用，请改成后端代理模式。
