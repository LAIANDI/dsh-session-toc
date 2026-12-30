# 会话目录 · Session TOC

> 把长对话，变成可导航的目录。

为 DeepSeek Harness（DSH）打造的原生右侧栏插件：把当前会话的每一轮问答整理成提纲卡片，支持**后续收起、即时搜索、倒序切换和点击回到原文**。

![会话目录：把长对话，变成可导航的目录](assets/cover.png)

打开长会话，想找回前面某一轮结论时，通常只能不断滚动，或者凭记忆重读整段对话。**Session TOC** 在 DSH 右侧栏里提供一份独立的目录：编号、问题、回答预览集中显示；点击卡片后，回到聊天里的原始消息，而不是打开一份新的副本。

> 配图是使用演示数据绘制的界面示意图，不是实际聊天记录截图。

| | |
|---|---|
| 插件包名 | `@laiandi/dsh-session-toc` |
| 当前版本 | `0.2.0` |
| 适用应用 | DeepSeek Harness 桌面端 |
| 已验证环境 | Windows · DSH Desktop `2.0.29-next`（DSH Core `0.3.0-rc.3`） |
| 权限与依赖 | 无运行时依赖，无网络请求，不写入浏览器存储 |
| 许可证 | [MIT](LICENSE) |

## 功能

- **整段会话，一份目录。** 一轮问答对应一张卡片，用圆角数字徽标标出轮次，展示提问摘要和该轮最终回答的预览；不只包含屏幕上已经加载的消息。
- **后续收进子目录。** 没有新提问的续写、复核记录归在上一轮提问下，父卡片右下角的数字胶囊显示条数。它们默认收起，点数字展开或再次收起；点父卡片本身仍然是定位到原来的提问。搜索命中子条目时会自动展开并保留父项作为上下文。
- **搜索你记得的内容。** 在问题、回答预览和轮次编号中即时筛选；输入 `12` 可以直接寻找第 12 轮（仍兼容 `#12`）。搜索的是目录提供的预览，不是无限长的完整原文。
- **最新优先，也能从头读起。** 默认把最新一轮放在最上面，适合继续刚才的话题；点一下排序按钮即可最早优先，从头回看整段会话。
- **点击，回到原处。** 定位目标消息，短暂描边提示落点；如果目标在尚未加载的历史里，会先按需载入，再进行定位与核验。
- **跟随 DSH 的界面语言与主题。** 内置简体中文和英文文案，其余已适配语言暂用英文。卡片层级、选中侧条、控件和文字对比度都随明暗主题取色；读屏标签同时读出轮次与问题。
- **安静地待在侧边栏。** 不启动后台服务，不发送网络请求。目录随会话的 `turnOutline` 更新；面板打开时定时读取当前可见轮次，让目录里的选中项跟着聊天位置走，关闭面板即清理定时器和定位状态。
- **未完成的内容也有交代。** 还没有最终回答的轮次会显示「尚未生成最终回答」，没有文字内容的轮次也不会空白或报错。

## 界面预览

![会话目录界面示意图，演示数据](assets/preview.png)

在右侧栏打开「会话目录」后：

1. 顶部是**搜索框**，下方显示总轮数和当前排序。
2. 顶层卡片依次给出轮次编号、问题、回答预览。带数字胶囊的卡片还有默认收起的后续；展开后，子条目缩进显示在父卡片下方，保留回答预览和待回答状态，但不再重复编号，仍可逐条点击定位。
3. 点击任意匹配卡片，聊天区定位到原始消息并给出短暂的视觉反馈。
4. 排序按钮只改变目录的排列，不会反向重排你的聊天记录。

## 安装

当前通过 [GitHub Release 的 `.tgz` 包](https://github.com/LAIANDI/dsh-session-toc/releases/latest) 分发。DSH Desktop 的 `desktop` profile 由 Electron 独占管理，CLI 的 `dsh plugin` 不能直接改它；桌面用户请在插件管理界面中安装这个 Release 包，社区收录后也可以直接在插件市场搜索 **Session TOC** / **会话目录**。

验证过的 CLI 安装方式（适用于 CLI 管理的 `web` 等 profile，`pnpm` 需在 PATH 中）：

```powershell
# v0.2.0 的 tarball URL；profile 名按实际配置替换
dsh plugin --profile web add https://github.com/LAIANDI/dsh-session-toc/releases/download/v0.2.0/laiandi-dsh-session-toc-0.2.0.tgz

# 对 CLI 启动的 profile，下次启动时加载
```

发版时已在隔离的 `DSH_HOME` 中对 `web` profile 做过 tarball 安装验证：`pnpm add` 成功，`--dump-config` 正常解析，并在合成配置中出现 `laiandi-session-toc` 与 `@laiandi/dsh-session-toc`。

> npm 上同名的非作用域包不是本项目。安装时请认准带 `@laiandi/` 作用域的包名。

## 开始使用

1. 重启 DSH，打开任意一个有多轮对话的会话。
2. 在右侧栏选择「会话目录」图标。目录默认以**最新优先**展示当前会话。
3. 试着输入关键词，或直接输入轮次数字 `5` 寻找第 5 轮（输入 `#5` 也可以）。
4. 点击一张卡片。目标消息已经加载时会直接定位；还在更早的分页里时，会先请求加载历史。
5. 想按时间顺序回顾，点击「最新优先 ↓」切换为「最早优先 ↑」。
6. 想读某次提问之后的续写，点击父卡片右下角的数字胶囊展开后续；子目录只显示回答预览，也可以点击定位。再次点击即可收起。
7. 如果显示「没有找到这一轮」或定位超时，可以重试，或手动滚动到相应历史页后再点击。

## 它是怎样工作的

![一次点击发生了什么：读取轮次、按需载入、准备定位、核对落点](assets/jump-flow.png)

插件由两个很薄的部分组成：

- **宿主入口 `index.js`**：以 `@laiandi/dsh-session-toc` 的包身份声明 DSH bundle，不启动服务、不申请额外权限。
- **浏览器客户端 `client.js`**：注册右侧栏标签，使用宿主提供的 `turnOutline` 会话投影生成目录，复用 DSH 的界面令牌。点击条目后，通过桌面端的消息数据属性绑定目标行，必要时先调用会话历史页加载接口，再设置滚动位置、读取消息的包围盒核验落点，并用约 1.65 秒的描边动画给出反馈。目标不可达时会在面板底部明确提示。

这个分工让目录始终以当前会话的投影为准，不复制一份聊天状态，也不修改消息内容。

## 兼容性与边界

- **已实测**：Windows 上的 DSH Desktop `2.0.29-next`，包含多轮会话目录、后续默认收起与展开/收起、实时搜索、两种排序、已加载与未加载定位、中英文切换、重建 bundle 后启动检查。
- **定位是桌面端集成点。** 跳转依赖当前 DSH 的会话路由绑定、消息 DOM 标记、滚动容器和阅读意图。DSH 升级后，如果这些结构发生变化，插件可能需要同步适配；此时目录浏览通常仍可使用，但定位需要重新验证。
- **只处理当前会话。** 不提供跨会话搜索、书签、导出或云端索引。
- **搜索范围是目录预览。** 问题和回答预览由宿主投影给出，可能截断；不会在浏览器里重新扫描或保存完整聊天记录。
- **主题与字体。** 跟随 DSH 自身的语言和明暗主题；没有独立设置面板或常驻后台。

遇到问题时，请附上 DSH 版本、操作系统、能否打开目录、是否能搜索、点击后的具体表现，以及控制台或 DSH 日志中的相关报错。

## 从源码运行

插件零运行时依赖，不需要先执行 `npm install` 就能测试。

```powershell
git clone https://github.com/LAIANDI/dsh-session-toc.git
cd dsh-session-toc

# 指向你的 DSH 应用目录（包含 package.json 和 node_modules）
$env:DSH_INSTALL_DIR = 'C:\Path\To\DSH\resources\app'
npm run check

# 生成可安装的包
npm pack
```

`npm run check` 会做两个入口文件的语法检查，并运行轻量级冒烟测试：借助 DSH 安装目录解析宿主依赖，在受控的模拟环境里检查客户端清单、右栏注册、本地化、顶层纯数字轮次徽标、后续不重复编号及其默认归组与展开/收起、排序、搜索上下文和读屏标签的渲染输出。定位仍需在实际侧栏中检查。

开发时，在 DSH 配置目录的插件链接下指向本仓库，重新构建客户端 bundle 并重启即可查看改动。请保留原有的插件配置备份，不要直接把本仓库当作完整 DSH 配置目录。

### 项目结构

```text
dsh-session-toc/
├─ index.js             宿主入口：包身份，无后台行为
├─ client.js            右侧栏标签、目录 UI、搜索、排序、按需定位
├─ locale/              zh-CN、en-US 文案
├─ assets/              图标、流程图和原创界面示意图
├─ docs/                交互与验证记录
├─ tests/smoke.cjs      零依赖冒烟测试
├─ tools/make_assets.py 原创示意图生成脚本（仅开发用，需 Python、Pillow、NumPy）
├─ icon.svg             跟随主题的单色 SVG 图标
├─ package.json         插件清单、导出与 scripts
├─ screenshots.json     插件市场的预览图列表
├─ CHANGELOG.md
└─ LICENSE
```

## English

**Session TOC** is a native right-sidebar table of contents for DeepSeek Harness desktop. Each user turn becomes a rounded, plain-numbered card with its question and final-answer preview. Prompt-less follow-ups are folded beneath the preceding turn by default; use the numbered chevron on the parent card to show or hide them. Search cards, toggle newest-first or oldest-first ordering, and click to return to the original message. When the target belongs to an earlier page, the plugin requests history on demand before scrolling and briefly highlighting the turn.

The artwork above is an illustrative mockup with invented demo text. There are no runtime dependencies, remote requests, or persistent browser-storage writes. Validated on Windows with DSH Desktop `2.0.29-next`; message binding and jump behavior depend on desktop DOM structure and should be re-tested after DSH upgrades. Install the scoped `@laiandi/dsh-session-toc` release tarball from this repository; the unscoped npm package is a different project.

## 许可证

[MIT](LICENSE) © 2026 LAIANDI。

这是独立开发的社区插件，不代表 DSH 官方。产品名称和界面示意仅用于说明插件用途。
