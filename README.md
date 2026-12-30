# Video Master 2.0

**从一句创意到可交接的镜头方案。** 用同一个片名比较多种动态风格，选定排版、材质、运镜与节奏，再让 Codex、Antigravity 或其他支持 Agent Skills 的助手按方案制作和验收。

[MIT 许可](LICENSE) · [导演选片指南](references/guide.md) · [渲染与质检](references/operate.md) · [第三方资料](THIRD_PARTY.md)

![同一主题下的极光玻璃、瑞士极简与电影科技三组动态试片](docs/studio.png)

## 先试一遍

下载并解压仓库，双击 **[docs/studio.html](docs/studio.html)**。无需登录、API Key 或安装依赖。请用浏览器打开下载的 HTML 文件，GitHub 文件页只展示源码。

1. 输入「人工智能改变未来」，并排比较 3–5 个方向。每个方向有 4 秒无声图形示意。
2. 试试「16 瑞士极简排版 + 10 极光玻璃材质 + L2 慢推」。打开大图拖动时间轴，下载关键帧。
3. 确认本片方案，复制文本给 AI，或者把导出的 JSON 放入项目目录。离线页不会自动回传选择。

## 能做什么

| 场景 | 用法 |
| --- | --- |
| 不知道用什么风格 | 智能引导默认开启。按主题和偏好选片，也可以让 AI 指定候选 |
| 有明确创作要求 | 全自动、导演、专业自定义三种附加模式。动效强度从 L1 到 L5 |
| 查镜头和素材 | 66 种风格、264 个动效与运镜术语、115 条视频和 11 条图片提示词参考 |
| 记住偏好 | 本机服务按全局与场景分别保存。项目要求优先，只有明确保存才写入长期库 |
| 制作和交付 | 通过本地 HyperFrames、GSAP、FFmpeg 和 FFprobe 渲染、转 GIF、抽帧、核对规格 |

选片页呈现排版和节奏示意。真实素材、配音和完整影片需要相应的制作工具。Remotion、Manim 和其他可选路线见 [实现指南](references/build.md)。

## 本机使用

推荐 Python 3.11+ 和 Node.js 22.19+。以下命令在仓库根目录运行。Windows 可直接双击 `Video Master 2.0.cmd` 启动带偏好管理的选片室。

```sh
git clone https://github.com/xiyang24-CN/video-master.git
cd video-master
python -X utf8 scripts/vm.py studio
```

本机服务只监听 127.0.0.1，关闭终端或按 Ctrl+C 退出。偏好文件位于仓库同级的 `video-master-data/preferences.json`。如果有多份安装，使用同一主目录即可共享设置。

```sh
python -X utf8 scripts/vm.py guide "山水之间的茶文化" --scene 文化 --out preview.html
python -X utf8 scripts/vm.py lookup style 16
python -X utf8 scripts/vm.py lookup motion 035
python -X utf8 scripts/vm.py lookup prompt 风光
python -X utf8 scripts/vm.py prefs show
python -X utf8 tests/smoke.py
```

## 接入 AI 助手

将仓库克隆到客户端的技能目录下，保留 `video-master/SKILL.md` 层级。Codex 可用 `~/.agents/skills/video-master`，Antigravity 可用 `~/.gemini/config/skills/video-master`。已有同名技能时先保留现有版本。也可让能读本机文件的 AI 直接读取 [SKILL.md](SKILL.md)。

> 使用 video-master 给我做一支 30 秒的科技产品宣传片。先让我看三个同主题方向，等我选定后再制作。

## 可选渲染环境

安装可从 PATH 调用的 FFmpeg、FFprobe，以及 Chrome 或 Edge。以下示例在仓库根目录安装固定版本的 Node 依赖，独立于全局环境。

```sh
npm install --ignore-scripts --no-audit --no-fund
```

PowerShell 示例。将自检工程创建在仓库外的新目录中。

```powershell
$env:VM_RUNTIME = (Get-Location).Path
$vm = (Resolve-Path ./scripts/vm.py).Path
python -X utf8 $vm doctor
python -X utf8 $vm new ../orbit-test
Set-Location ../orbit-test
python -X utf8 $vm hf lint
python -X utf8 $vm hf render --output orbit.mp4 --fps 30 --workers 1 --strict-all --no-best-effort --refuse-outside-files
python -X utf8 $vm check orbit.mp4 --width 960 --height 540 --seconds 4 --fps 30 --codec h264 --audio no
python -X utf8 $vm sheet orbit.mp4 contact.png
python -X utf8 $vm gif orbit.mp4 orbit.gif
```

如需长期使用，可将 `VM_RUNTIME` 指向含 node_modules 的目录，或使用仓库同级的 video-master-runtime。也可设置 `HYPERFRAMES_BROWSER_PATH` 指定浏览器。doctor 会检查完整渲染环境，仅选片和检索时可跳过。自动检查通过后仍需审看实际内容。

## 开放使用

原创代码和文档采用 [MIT](LICENSE)。欢迎修改、商用、分发和提交改进，请保留相应许可与署名。上游参考资料来源和运行依赖的使用范围见 [THIRD_PARTY.md](THIRD_PARTY.md)。请勿提交个人偏好、客户素材、密钥或未授权媒体。
