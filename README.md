<div align="center">
  <img src="assets/menav.svg" alt="MeNav" width="120">
  <h1>MeNav</h1>
  <p>
    一个轻量的个人导航网站
  </p>
</div>

[![License](https://img.shields.io/badge/License-AGPL--3.0-blue.svg)](https://www.gnu.org/licenses/agpl-3.0.html)
[![GitHub stars](https://img.shields.io/github/stars/fqxmczw/menav)](https://github.com/fqxmczw/menav/stargazers)
[![GitHub Pages 部署](https://github.com/fqxmczw/menav/actions/workflows/deploy.yml/badge.svg)](https://github.com/fqxmczw/menav/actions/workflows/deploy.yml)

**[打开导航站](https://fqxmczw.github.io/menav/)** · [快速开始](#快速开始) · [部署方式](#部署方式) · [路线图](ROADMAP.md)

本站基于 [rbetree/menav](https://github.com/rbetree/menav) 定制，用 Astro 将 YAML 书签、项目列表、RSS 文章和 Markdown 内容打包成静态网站。推送到 `main` 后，GitHub Actions 自动构建并发布到 GitHub Pages。

## 导航站入口

| 页面 | 访问内容 |
| --- | --- |
| [书签](https://fqxmczw.github.io/menav/?page=bookmarks) | 首页、分类书签、山景时钟和桌面待办 |
| [项目](https://fqxmczw.github.io/menav/?page=projects) | GitHub 仓库与贡献热力图 |
| [文章](https://fqxmczw.github.io/menav/?page=articles) | RSS 文章和订阅来源 |
| [关于](https://fqxmczw.github.io/menav/?page=content) | 站点介绍与使用说明 |

分享某个分类时，先在侧栏点选分类，再复制地址栏中的完整链接。页面 ID 来自 [站点配置](config/user/site.yml) 的 `navigation[].id`，分类位置由链接末尾的 `#` 片段指定。

## 预览

<p align="center">
  <img src="assets/preview_light.png" alt="明亮主题预览" width="48%">
  <img src="assets/preview_dark.png" alt="黑暗主题预览" width="48%">
</p>

## 使用导航站

- **搜索**　按 `Ctrl + K` 或 `⌘ + K` 聚焦搜索框。可按名称、拼音或域名查找书签，按 `Esc` 清空搜索。打开搜索引擎菜单后，用方向键选择，按回车确认。
- **书签**　点击卡片在新标签页打开链接。没有填写描述时，卡片仅显示图标和名称。站点图标加载期间会显示名称首字。
- **分类**　点击标题或聚焦后按回车、空格展开和收起。顶部双箭头可批量操作当前页的分类。手机上点左上角菜单可快速跳转。
- **待办**　桌面首页点击加号添加任务，按回车保存，按 `Esc` 关闭输入框。勾选后更新完成数。待办保存在当前浏览器的本地存储中。
- **主题与动效**　本站默认跟随系统主题，点击右上角按钮可切换日景与夜景。系统开启“减少动态效果”时，页面切换和分类折叠会直接完成。

## 技术栈

- Astro（静态页面构建）
- HTML5 + CSS3
- JavaScript (原生)
- YAML 模块化配置
- Google Favicon API 与随站点构建的 Font Awesome 6 图标字体

运行环境要求：Node.js `22.12+`，包管理器继续使用 npm。

## 项目结构

```text
menav/
├── src/        # Astro 页面/组件、数据准备、书签处理、前端脚本
├── scripts/    # 构建、开发、同步、检查脚本
├── config/     # 模块化配置
├── assets/     # 静态资源
├── public/     # 日景和夜景 WebP 图片及构建时生成的资源
├── bookmarks/  # 书签导入相关
└── dist/       # 构建产物
```

## 文档导航

- 项目路线图（阶段目标 / 优先级 / 非目标）：[`ROADMAP.md`](ROADMAP.md)
- 历史更新记录（README 不再维护）：[`CHANGELOG.md`](CHANGELOG.md)
- 更新说明2025/12/27（兼容性移除 / 迁移指南）：[`config/update-instructions-20251227.md`](config/update-instructions-20251227.md)
- 配置系统（完全替换策略、目录结构、示例）：[`config/README.md`](config/README.md)
- 书签导入（格式要求、流程、常见问题）：[`bookmarks/README.md`](bookmarks/README.md)
- 源码结构（架构边界、SiteModel、脚本职责）：[`src/README.md`](src/README.md)
- 静态资源（样式/图片等）：[`assets/README.md`](assets/README.md)

## 快速开始

用于本地开发预览与构建静态站点；在线部署见 [部署方式](#部署方式)。

<details>
<summary>点击展开</summary>

通过以下步骤快速设置您的个人导航站：

1. 克隆仓库

```bash
git clone https://github.com/fqxmczw/menav.git
cd menav
```

2. 安装依赖

```bash
nvm use
npm install
```

请确保本机 Node.js 版本为 `22.12+`；仓库提供 `.nvmrc` 固定主版本为
`22`，使用 nvm 时先运行 `nvm use`。Windows 和 WSL/Linux 环境不要共用
`node_modules`，请在各自环境中分别安装依赖。

（本仓库的 GitHub Actions/CI 已改为使用 `npm ci`，以获得更稳定、可复现的依赖安装（基于 `package-lock.json`）；本地开发可继续使用 `npm install`，也可直接使用 `npm ci`。）

3. 初始化并完成配置（见[设置配置文件](#设置配置文件)）

```bash
npm run init-config
```

该命令会在 `config/user/` 不存在时从 `config/_default/` 复制一套完整配置；若
`config/user/` 已存在，会直接跳过，避免覆盖您的配置。

4. 导入书签（可选）
   - 将浏览器导出的HTML格式书签文件放入`bookmarks`目录
   - 运行书签处理命令：

   ```bash
   npm run import-bookmarks
   ```

   - 若希望生成结果保持确定性（便于版本管理，减少时间戳导致的无意义 diff）：

   ```bash
   MENAV_BOOKMARKS_DETERMINISTIC=1 npm run import-bookmarks
   ```

   - 系统会自动将书签转换为配置文件保存到`config/user/pages/bookmarks.yml`

- **注意**：`npm run dev`命令不会自动处理书签文件，必须先手动运行上述命令
- `npm run dev` 默认会刷新 `articles/projects` 的联网缓存（若你希望离线启动，请使用 `npm run dev:offline`）
- `npm run dev:astro` 使用 Astro dev server，适合组件开发；启动前会准备 `public/` 资源并监听配置、资源和 runtime 变更

5. 构建

```bash
# 启动开发服务器
npm run dev
```

开发服务器默认从 `http://localhost:5173` 启动；若默认端口被占用，会自动尝试后续端口。需要固定端口时可设置 `PORT=5174 npm run dev` 或 `MENAV_PORT=5174 npm run dev`，显式端口被占用会直接报错。

页面深链接统一使用 `/?page=<页面ID>`，分类定位使用 `/?page=<页面ID>#<分类slug>`。未知路径不会自动回跳，静态部署时请分享上述查询参数形式的 URL。

```bash
# 离线启动开发服务器（不刷新联网缓存）
npm run dev:offline
```

```bash
# Astro 快速开发模式（组件热更新，仍会校验配置并打包 runtime）
npm run dev:astro
```

```bash
# 生成静态HTML文件（纯离线，不刷新 RSS/GitHub 缓存）
npm run build
```

构建后的文件位于`dist`目录。需要刷新 RSS、projects 仓库统计或贡献热力图缓存时，先运行：

```bash
npm run sync
```

`npm run generate` 与 `npm run build` 使用同一套离线构建语义；`npm run dev` 会显式联网刷新缓存，`npm run dev:offline` 不联网。

6. 提交前检查（推荐）

```bash
# 默认快速检查（语法检查 + 单元测试 + 构建 + 最终审计）
npm run check
```

`npm run check` 等同于 `npm run check:fast`，用于日常提交和默认 CI。

```bash
# 可选：真实浏览器契约测试（需要 Playwright Chromium）
npm run check:browser
```

（可选）格式化代码：

```bash
npm run format
```

</details>

## 部署方式

用于将生成的静态站点发布到 服务器 or CI/CD；本地构建见 [快速开始](#快速开始)。

### 快速部署到GitHub Pages（推荐）

<details>
<summary>点击展开</summary>

#### 第一步：前置设置

1. Fork仓库:
   - 点击右上角的 Fork 按钮复制此仓库到您的账号

2. 启用Actions:
   - 进入fork后的仓库
   - 点击顶部的 "Actions" 标签页
   - 点击绿色按钮 "I understand my workflows, go ahead and enable them"

3. 配置Pages:
   - 进入仓库的 Settings -> Pages
   - 在 "Build and deployment" 部分
   - Source: 选择 "GitHub Actions"

#### 第二步：自定义配置

创建个人配置文件:

- **重要:** 始终创建自己的用户配置文件，不要直接修改默认配置文件
- 完成配置文件（见[设置配置文件](#设置配置文件)）
- 提交您的配置文件到仓库

#### 第三步：等待自动部署

- GitHub Actions会自动检测您的更改
- 构建并部署您的网站
- 部署完成后，您可以在 Settings -> Pages 中找到您的网站地址
  - 站点内容的“时效性数据”（RSS 文章聚合、projects 仓库统计、贡献热力图）会由部署工作流先执行 `npm run sync` 刷新，再执行离线 `npm run build`
  - 也支持定时刷新：默认每天 UTC 02:00 触发一次（GitHub Actions cron 使用 UTC；北京时间=UTC+8，可在 `.github/workflows/deploy.yml` 中调整 `schedule.cron`）

**重要: Sync fork后需要手动触发工作流**:

- 当您使用GitHub界面上的"Sync fork"按钮同步本仓库的更新后
- GitHub Actions工作流不会自动运行
- 您需要手动触发构建流程:
  - 进入 Actions 标签页
  - 选择左侧的 "Build and Deploy Site" 工作流
  - 点击 "Run workflow" 按钮

</details>

### Docker 部署（可选）

<details>
<summary>点击展开</summary>

仓库已内置 `docker-compose.yml`，并提供 GHCR 预构建镜像；两种方式都建议统一使用 Docker Compose。

> 说明：容器每次启动都会在容器内执行 `npm run build` 生成 `dist/`，然后用 nginx 提供静态文件。
>
> 请在仓库根目录执行（需要 `config/_default` 等文件）。

#### 方式 A：使用预构建镜像（推荐，免本地构建）

```bash
docker compose pull
docker compose up -d --no-build
```

#### 方式 B：本地构建镜像（适合二次开发/改源码）

```bash
docker compose up -d --build
```

默认访问地址：`http://localhost:8080`

#### 可选参数（环境变量）

```bash
MENAV_PORT=80 MENAV_ENABLE_SYNC=true MENAV_IMPORT_BOOKMARKS=true docker compose up -d --no-build
```

- `MENAV_PORT`：宿主机端口（默认 `8080`）
- `MENAV_ENABLE_SYNC`：启动构建时是否联网执行 `sync-*`（默认 `false`，更稳定）
- `MENAV_IMPORT_BOOKMARKS`：启动构建前是否执行 `npm run import-bookmarks`（默认 `false`）

#### 配置与更新

- 配置目录挂载在 `./config`，个人配置按“完全替换策略”建议：先运行 `npm run init-config`，再修改 `config/user/`（见 [设置配置文件](#设置配置文件) 与 `config/README.md`）。
- 如需导入书签：将浏览器导出的书签 HTML 放到 `./bookmarks/`，并设置 `MENAV_IMPORT_BOOKMARKS=true` 后重启容器。
- 修改配置/书签后生效方式（触发重新构建）：

```bash
docker compose restart menav
```

</details>

### 部署到服务器

<details>
<summary>点击展开</summary>

如果您想部署到自己的Web服务器，只需要以下几个步骤：

1. 构建静态网站:

```bash
npm run build
```

`npm run build` 默认离线。如果需要先刷新 RSS、projects 仓库统计和贡献热力图缓存，请执行 `npm run sync && npm run build`。

2. 复制构建结果:
   - 所有生成的静态文件都位于 `dist` 目录中
   - 将 `dist` 目录中的所有文件复制到您的Web服务器根目录

3. 配置Web服务器:
   - 确保服务器配置为提供静态文件
   - 对于Apache: 在网站根目录中已有正确的 .htaccess 文件
   - 对于Nginx: 添加以下配置到您的server块:

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /404.html;
    }
}
```

4. 更新配置:
   - 如果您想在服务器上更新网站，只需重复上述步骤1-2
   - 或者设置自动部署流程，例如使用GitLab CI/CD或Jenkins

</details>

### 其他CI/CD托管选项

<details>
<summary>点击展开</summary>

除了GitHub Pages外，您还可以使用其他各种CI/CD服务部署MeNav：

**如 Vercel / Netlify / Cloudflare Pages**:

- 连接您的GitHub仓库
- 设置构建命令为`npm run build`
- 设置输出目录为`dist`

Vercel 部署:

1. 登录 Vercel，点击 `Add New...` → `Project`
2. 选择 `Import Git Repository`，连接并选择你的 MeNav 仓库
3. 构建配置（一般选择 `Other` 或保持默认自动识别即可）：
   - `Build Command`: `npm run build`
   - `Output Directory`: `dist`
   - `Install Command`（可选，但更稳定）：`npm ci`
4. 点击 `Deploy`，等待完成后用 Vercel 分配的域名/自定义域名访问

**如果您只使用第三方平台部署（不使用 GitHub Pages）**：

为避免 GitHub Actions 中的 Pages 配置错误，您可以禁用 GitHub Pages 部署步骤：

1. 进入仓库的 Settings -> Secrets and variables -> Actions
2. 点击 "Variables" 标签页
3. 点击 "New repository variable"
4. 名称填写：`ENABLE_GITHUB_PAGES`
5. 值填写：`false`
6. 点击 "Add variable"

设置后，GitHub Actions 仍会自动构建网站（包括书签处理和 `npm run sync` 等），但会跳过 GitHub Pages 部署步骤，避免报错。第三方平台（如 Vercel/Cloudflare Pages）会自动检测到代码变化并部署。

> 如果你希望在构建时刷新“时效性数据”（RSS 文章聚合、projects 仓库统计），请将构建命令改为：
>
> ```bash
> npm ci && npm run sync && npm run build
> ```
>
> 说明：`npm run sync` 会按 best-effort 顺序执行 projects 仓库统计、贡献热力图和 RSS 文章聚合，并写入 `dev/` 缓存（仓库默认 gitignore）；同步失败会记录告警但不阻断后续 `build`。
>
> 备注：`dev/` 只用于构建过程的中间缓存，默认不会被提交到仓库；部署时也只会上传 `dist/`，不会包含 `dev/`。

> **书签转换依赖 GitHub Actions**
> 如果需要使用书签自动推送功能，必须先在 GitHub 仓库中启用 GitHub Actions
>
> **部署流程**：
>
> ```
> 1. 上传书签 → 2. GitHub Actions 处理 → 3. 使用处理完成的代码在 GitHub Pages 自动部署
>                            ↓
>           4. 其他 CI/CD 托管平台检测到变化 → 5. 使用处理完成的代码自动部署
> ```

无论选择哪种部署方式，请确保创建并使用您自己的配置文件，而不是直接修改默认配置。

</details>

## 设置配置文件

MeNav 使用模块化配置方式，将配置分散到多个 YAML 文件中，更易于管理和维护。

完整说明请直接看：[`config/README.md`](config/README.md)（以该文档为准）。

> **🔔 重要提示：** 请务必在`config/user/`目录下创建并使用您自己的配置文件，不要直接修改默认配置文件，以便后续更新项目时不会丢失您的个性化设置。

在加载配置时遵循以下优先级顺序：

1. `config/user/` （用户配置）（优先级最高）
2. `config/_default/` （默认配置）

**注意：** 采用完全替换策略，而非合并。系统会选择存在的用户配置，完全忽略默认配置。

### 最小可用配置（快速指引）

- 首次使用建议先运行 `npm run init-config`，再修改 `config/user/`（因为配置采用“完全替换”策略，不会从默认配置补齐缺失项）。
- 至少需要有 `config/user/site.yml`（缺失时构建会直接报错退出，避免生成空白站点）。

## 书签导入功能

MeNav 支持从浏览器导出的 HTML 书签文件导入站点配置，快速批量添加网站链接。MarksVault 可作为书签文件进入仓库的入口，将书签 HTML 推送到 `bookmarks/` 目录；MeNav 负责把这些文件转换为 YAML 配置并重新构建静态站点。

完整说明请直接看：[`bookmarks/README.md`](bookmarks/README.md)（以该文档为准）。

## 图片来源

时钟背景取自 Unsplash，已裁剪并压缩为随站点发布的 WebP 图片。[日间山谷原图](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b) · [星空雪山原图](https://images.unsplash.com/photo-1519681393784-d120267933ba)
