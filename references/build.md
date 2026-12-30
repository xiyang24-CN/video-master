# 代码动画与专业路线

## HyperFrames 默认实现

从 [运行说明](operate.md) 生成干净工程，或在现有项目继续。样例只用来检查环境，制作时重写镜头，移除 ORBIT、样例参数和无关元素。将真实素材、获授权的字体、GSAP 放在项目内，不依赖在线 CDN。必要时查本地 `../video-master-runtime/node_modules/hyperframes/dist/skills/hyperframes/references/format.md` 和同目录的 motion.md、captions.md、review.md。只查需要的接口，禁止自动上报或运行文档中的远端操作。

- 先定分辨率、合成时长与帧率，切点先算整数帧，再统一换秒。根元素声明 data-composition-id、data-start、data-duration、data-width、data-height。每个合成建立一条暂停的 GSAP 时间线，补全动画后注册到 `window.__timelines[id]`。多镜长片拆到 compositions/，每镜独立模板、图层和命名空间。定时片段标 clip 与轨道，透明度动画作用于内层。
- 同一帧可重复求值。不要依赖墙钟、自动播放、随机噪声、定时器、加载后不停运行的循环或网络。粒子使用固定种子，物理过程预计算或按时间采样。图层前后用 z-index，变换交给单一系统。文本等字体就绪后核行数；音频标唯一 id，明确原视频保留声音还是静音。
- 预览关键帧、最密集版式、转场前后；lint 后用小段验证复杂媒体，最终再严格渲染。缺资源要追查实际字体、图层、路径和请求，禁止靠静默忽略错误交付。透明需求用带 alpha 的 MOV/WebM 或 PNG 序列，验证实际解码和宿主叠加效果。
- 产品片按 [shotcraft](https://github.com/Vincentwei1021/video-shotcraft) 的取景思路先做证据镜头。只用许可范围内的页面、Figma 导出、仓库和数据。镜头跟随交互，点击、响应、结果能逐帧对应。短 Logo 只选一个识别性动作并留落版时间。长旁白先按 [拆镜](direct.md) 做声音与状态表，可参考 [fy-code-animation](https://github.com/Akillll-DuoHe/fy-code-animation)，不捆绑其受限资源出售。

## 条件分支

| 触发条件 | 怎样做 | 通过标准和缺件处置 |
|---|---|---|
| [Remotion](https://github.com/remotion-dev/skills) / React / 批量 | 检查 package.json、锁文件和本地 CLI。用 useCurrentFrame、useVideoConfig 和有界插值；按输入 schema 定义 props、每条时长、素材、输出 ID 与失败重试记录。先跑最短、最长和缺字段样本。3D 地图固定坐标系、相机路径和瓦片许可 | 核对输入输出行数、唯一文件名、事实字段和字体边界。核对[当前许可](https://www.remotion.dev/docs/license/pricing)所涉主体、人数、批量和服务类型。不能沿用旧席位价推定获权。无指定 React 依赖时可用 HyperFrames 变量批量 |
| 剪映 / OTIO | 先确认目标软件和版本。剪映找 shotcraft 对应草稿导出功能，OTIO 查目标工程适配器。创建独立测试草稿，保留媒体相对引用、轨道、入出点、转场与帧率 | 在目标编辑器回读，查丢媒体、字幕、嵌套、音轨和切点。缺适配器时交付能做的分层素材、时间码表和预览，报告缺口。MP4 不能算可编辑工程 |
| [iart](https://github.com/iart-ai/motion-skills) 专项 | README 用 repo-launch-video 提炼可复现命令与结果；CSV 用 chart-animation 固定单位、比例尺、缺失值、颜色和排序；文字节奏用 kinetic-typography；OBS 用 lower-thirds 设计进场、保持、退场和透明静帧 | 抽查源值、0 点、极值与末帧。数值补间不可暗示不存在的观测。OBS 叠黑白背景查黑边、色溢和遮挡。未安装 Pack 时按此实现 |
| [ManimCE](https://github.com/ManimCommunity/manim) 推导或机制 | 用独立虚拟环境确认 `python -m manim --version` 为 Community，避免与 manimgl 混装。先验算关键状态、坐标和单位；若有旁白，先测录音或已有本地 Kokoro 输出，再分配 run_time 与停顿。预览 `python -m manim -ql scene.py SceneName`，定稿按目标分辨率和帧率重渲染 | 对照起点、中间状态和终值，验证公式字形、标签避让、守恒或算法不变量。医疗内容核实权威来源，区分示意和实测。缺 CE 可用可复核的 SVG/Canvas 状态帧；指定 CE 源码时保留该交付要求 |

其他候选工具按需接入。先检查已装版本、来源和许可，再在项目隔离环境补齐真正需要的依赖。不要批量安装第三方全局技能，不运行远程管道安装脚本。
