# Video Prompt Pro（顶级视频生成提示词）

来源：museaigen/awesome-muse-prompts（MIT，126 条，网站 museaigen.com/zh/gallery；/top 排行榜页不存在，无热度数据）。完整数据集在 `source/prompts.json`（含中英提示词全文），需要同类参考时按 topicSlug/tagsZh 检索最接近的 1-2 条学结构，不要整段照抄人物设定。

## 数据规律（126 条实测）
- 画幅：9:16 占 72 条（竖屏主流），16:9 占 40 条。接单默认竖屏，除非客户要横屏。
- 提示词长度：中位数约 2100 字符，长提示词是常态——细节密度决定质量，不要写一句话提示词。
- 高频要素出现率：camera 105/126、natural 95、light 93、background 91、handheld 67、slow 86、close-up 60、lighting 60。镜头、光线、背景、慢动作、自然感是标配。
- 专题分布：自拍Vlog 41、男友POV 18、80/90怀旧 14、时尚特写 13、电影剧情 7、变装转场 5、纪实风光 5、舞蹈 3、古风 2。真人感生活实拍是流量主力。

## 顶级提示词公式（每条按此拼装）
1. 画幅+媒介：vertical 9:16 / 16:9, photorealistic live-action video
2. 主体：年龄/发型/五官/皮肤质感/服装，写具体不写形容词堆砌
3. 场景背景：地点+环境细节+背景虚化程度
4. 光线：光源方向、色温、柔硬（soft warm window light 等）
5. 镜头：景别（close-up/medium）、机位（handheld selfie / first-person POV / static）、运镜（slow push-in / slight sway）
6. 动作时间轴：then 分段写动作顺序，slow + slightly 控制幅度，一条只做 1-2 个动作
7. 表情情绪：natural smile、eyes looking into camera 等微表情
8. 质感收尾：realistic skin texture, natural motion, no text, no watermark, no distortion

## 与既有技能配合
- mg-styles-15 定画面风格（15 种 MG 风格）
- motion-prompt 定运镜与动效（264 个编号，用户报编号即引用）
- 本技能定真人实拍提示词结构与细节密度
三者叠加顺序：先选 MG 风格 → 再选动效编号 → 最后用本公式写英文提示词。真人客户样品以本技能为主、动效为辅；代码动画样品以 MG+动效为主。

## 工作流
用户给需求 → 先在 prompts.json 里找同专题参考学结构 → 按公式写英文提示词（生成模型吃英文）→ 出片 → 自检：脸崩/手崩/高光细节/动作连贯，不过关改提示词重出并说明改了哪。
