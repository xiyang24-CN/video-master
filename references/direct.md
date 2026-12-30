# 导演与五个资料模块

新片定调先看 [导演选片](guide.md)。展示编号 01–15 沿用原 MG 文库，16–66 是新增设计卡，均可用 lookup style 查询。

## 把文字变成可拍的动作

先用一句话写清观众看完能复述什么。标出主语、操作、前后差异、转折与证据。一个镜头解决一个可见变化，换焦点才切镜。实拍或旁白已有节奏时先取真实时间码。不要逐句机械翻页。镜头表每行写清编号、起止帧 [入,出)、旁白或证据、主体起态→动作→落态、景别/运镜、接点、屏幕文字、音效和验收点。

示例，6 秒横屏产品片，30 fps。只在有真实素材支持这些状态时采用。

| 帧 | 要让人看到的变化 | 实现与验收 |
|---|---|---|
| 0–36 | 画面中散落的三个项目来自同一份文件 | 真实界面近景，焦点停在文件名，关闭通知并遮盖隐私 |
| 36–126 | 框选 → 触发整理 → 三项归入同一目录 | 鼠标先到再点，跟随共同锚点，保持行名和数量，动作处短促反馈 |
| 126–180 | 展开结果，完整看清三行 | 停稳后才出现结论，收尾不截字，静音也能读懂 |

## 查本机资料

见 [命令](operate.md)。以下路径相对 `references/library/`。按需打开单条或一个章节。`guide.md` 保留原入口文本，`origins.json` 记录原名、发布版逐文件 SHA-256，`catalog.json` 是可离线查询的派生索引。外部图鉴、音视频和字体不在包中。

- **mg-styles-15** 决定画面。`lookup style 03` 查展示编号，返回扁平矢量 `01-flat-vector.md`。展示编号与文件前缀不同。目录见 [风格对照](library/mg-styles-15/guide.md)。用户要自选时给选项；已授权设计就择一主风格，说明选择理由。提取线条、形体、光影、运动方式，忽略例片的固定主题、时长和音乐。按需参考 [评审维度](library/mg-styles-15/source/rubric.md)。
- **motion-prompt** 决定动作。`lookup motion 035` 查 #035 FPV 穿越机。#001–264 分属 11 册，详见 [分册](library/motion-prompt/guide.md)。编号超界不猜。单报“03 号”且不知道是风格还是动效时问清。代码迁移可看 [移植](library/motion-prompt/source/references/porting.md)，保留原作者署名和许可。
- **motion-design** 决定节奏。查 [时间、缓动、重量和编排](library/motion-design/source/guide.md) 中对应小节。把动作写成“谁在第几帧从哪里到哪里，如何减速，停几帧”。生成模型用自然语言写速度与方向。
- **video-prompt-pro** 从 [结构](library/video-prompt-pro/guide.md) 和 `lookup prompt 风光` 取至多两条例子。用 slug 加 `--detail` 定位正文。库内 115 条视频和 11 条图片，含无专题记录，按标题、标签也能查。学结构，重新设计人物场景，不输出数据集原文或宣称热度。
- **cinematic-video-master** 只打开需要的 [分镜](library/cinematic-video-master/source/references/cinematic-camera-storyboard.md)、[人像](library/cinematic-video-master/source/references/ultra-realistic-portrait.md)、[风景](library/cinematic-video-master/source/references/cinematic-landscape.md)、[纪实](library/cinematic-video-master/source/references/life-documentary.md)、[一致性](library/cinematic-video-master/source/references/consistency.md)、[模板](library/cinematic-video-master/source/references/prompt-template.md)、[拼接](library/cinematic-video-master/source/references/stitch-workflow.md) 或 [模型注意点](library/cinematic-video-master/source/references/model-notes.md)。模型能力以当前实际接口为准。

## 导演检查

- 建立视觉规则。主体、次级说明、背景按明度分层。固定网格、字号层级和留白，强调色只指向当前发生变化的对象。竖屏预留平台控件区，窄屏按真实观看尺寸审字。游戏美术参考按媒介、轮廓、构图、色彩、光照、材质、叙事密度、可读性重设计原创主体。
- 一次只引导一个焦点。入场可先试 0.25–0.5 秒减速，退出更快，组内从 2–4 帧错峰试起。数据按真实时间或明确标注压缩比。转场保留方向、共同轮廓或动作因果。用少量微动留出阅读段。3D 保持质量感、遮挡、接触阴影、关节约束与镜头视差。
- 多镜生成先锁定主体特征、服饰、道具朝向、空间轴线、光源、色温和参考图用途。逐镜写六段，包含时长与画幅、人物与环境、按秒动作、景别机位与镜头路径、声音与台词、参考边界与禁止项。每段一两个动作，标出下一镜接点。按用户语言输出，需要英文时另给。未授权云端时只做本地可做的部分。
- 验收时对照每镜首、中、尾和相邻切口，查手指、接触、脸部和服饰漂移、道具消失、穿模、曝光闪跳、口型、错字。模型不稳定的精确文字留给后期。只重做失效段，复查两侧衔接。
