# Motion Prompt 动效百科全书

## 这是什么

- 264 个动效、运镜、UI、网页特效、照片光效、画风、图表的名称 + 编号 + 中文含义 + 向 AI 提需求的示例，分 11 组，每组 24 个。
- 来源：showheyohtaki/motion-prompt（MIT 协议），图鉴：https://showheyohtaki.github.io/motion-prompt/
- 编号是全局唯一的 #001–#264，按编号引用不会搞混。11 组的编号范围：

| 编号 | 组 | 内容 |
|---|---|---|
| 001–024 | motion | 动效：入场、文字、转场、强调 |
| 025–048 | camera | 运镜与转场 |
| 049–072 | ui | 界面组件名称 |
| 073–096 | lp | 落地页与网页特效 |
| 097–120 | photo | 照片效果、光线与风格 |
| 121–144 | motion2 | 动效 2 |
| 145–168 | lp2 | 网页特效 2 |
| 169–192 | camera2 | 运镜与转场 2 |
| 193–216 | artstyle | 图像生成的画风 |
| 217–240 | diagram | 幻灯片图表 |
| 241–264 | lp3 | 网页特效 3 |

## 怎么用

- 用户想挑动效时：先给图鉴链接 https://showheyohtaki.github.io/motion-prompt/ 让用户自己看、自己挑，用户报编号或粘贴选择结果即可；不要替用户挑。
- 用户直接报编号时（如“开场用 #035，标题用 #005”）：去 `source/packs/` 里对应的中文分册查编号、中文名和含义，不要凭记忆编造编号和含义。
- 分册与编号的对应：motion 001–024、camera 025–048、ui 049–072、lp 073–096、photo 097–120、motion2 121–144、lp2 145–168、camera2 169–192、artstyle 193–216、diagram 217–240、lp3 241–264。
- 每个编号点开图鉴链接 `https://showheyohtaki.github.io/motion-prompt/#<编号>` 能看到动态示例。
- 视频里提到的例子都对得上：#035 FPV 穿越机镜头、#179 POV 镜头、#191 子弹时间、#005 遮罩显现、#007 数字递增。

## 和 MG 风格 skill 配合

- mg-styles-15 管“画面长什么风格”，motion-prompt 管“镜头和元素怎么动”，两个可以叠加着用，例如：12 合成波风 + 开场 #035 FPV 穿越机镜头 + 标题 #005 遮罩显现。
- 给视频生成模型（Veo、Sora 等）写提示词时：用元素的英文名 + 中文分册里的时长、缓动说明写成句子，不要直接贴代码。
- 做代码动画、网页时：先读 `source/references/porting.md` 再动手；单个元素的具体参数和参考代码在 `https://showheyohtaki.github.io/motion-prompt/api/v1/en/e/<编号>.txt`，需要时用浏览器打开来读，不要凭空写参数。
- 引用代码时保留原作者的 MIT 署名行（`// Motion Prompt #ID · MIT License (c) 2026 Shohei Ohtaki`）。

## 安装方式说明

- 这个 skill 只存了 Markdown 文档：11 个中文分册（`source/packs/`）和一份移植指南（`source/references/porting.md`）。
- 上游仓库自带的 Node 脚本（`scripts/motion-prompt.mjs`）和 `npx skills add` 安装方式没有装进来，所以这里不运行任何脚本、不执行下载的代码；查编号只读本地的中文分册，需要单个元素的参数时用浏览器读官方页面。
- 不要编造不存在的编号；编号不在 #001–#264 里时直接告诉用户，并给出最接近的几个。

## Source and limits

- 来源：https://github.com/showheyohtaki/motion-prompt ，MIT License，作者 Shohei Ohtaki。
- 中文分册由仓库的 `packs/<组>/README.zh-Hans.md` 原样保存，共 264 条，2026-12-10 核对过数量。
- 图鉴是英文和日文界面，但分册是中文的，查中文名用本地分册即可。
