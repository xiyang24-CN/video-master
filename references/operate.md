# 运行与跨 AI 接手

## 本机命令

在仓库根目录解析 $vm，再从项目工作目录用 PowerShell 执行，脚本只需要标准 Python。技能目录和相邻的 `video-master-runtime` 保持分离。后者含 HyperFrames、GSAP、FFmpeg、FFprobe，安装方式见项目 README。其他平台若只读文档，可直接用表格和本机可用的等价工具。不要借用其他视频技能的环境。

```powershell
$vm = (Resolve-Path './scripts/vm.py').Path
python -X utf8 $vm doctor
python -X utf8 $vm lookup style 12
python -X utf8 $vm lookup motion 005
python -X utf8 $vm lookup prompt 纪实
python -X utf8 $vm lookup prompt chaka-salt-lake-fpv-red-train-chase --detail
```

doctor 检查 52 份资料的散列、浏览器路径和本地程序版本。它不代表每个第三方工具都装好，也不证明渲染许可。只需要检索时可跳过体检。脚本用独立子进程传递 PATH，关闭 HyperFrames 用量遥测，不改系统 PATH。`hf` 直接转交本地 CLI，仍需审查每个命令，避免上报、登录、素材下载、覆盖或发布。已有项目先看依赖与版本。

```powershell
# 只在新目录建立 4 秒自检样例。实际制作须替换样例与规格
python -X utf8 $vm new orbit-test
Set-Location -LiteralPath orbit-test
python -X utf8 $vm hf lint
# 确认输出名空闲，检查警告，渲染需要本地浏览器与渲染锁目录写权限
python -X utf8 $vm hf render --output orbit-v01.mp4 --fps 30 --workers 1 --strict-all --no-best-effort --refuse-outside-files
python -X utf8 $vm check orbit-v01.mp4 --width 960 --height 540 --seconds 4 --fps 30 --codec h264 --audio no
python -X utf8 $vm sheet orbit-v01.mp4 contact-v01.png
python -X utf8 $vm gif orbit-v01.mp4 orbit-v01.gif --width 640 --fps 15
python -X utf8 $vm check orbit-v01.gif --width 640 --height 360 --seconds 4 --audio no --codec gif --max-bytes 2000000
```

逐条看退出码 `$LASTEXITCODE`。失败先诊断，不拿同名旧文件冒充新输出。新建工程、接触表和 GIF 拒绝覆盖；hf 使用新版本文件名。sheet 输出 4×3 等时间采样图，切口和首末帧另查。核对有声、黑场和冻结可运行以下命令，标记可疑区间后结合内容判断，设计留白和静止字幕可合理存在。

```powershell
$ff = 'ffmpeg'
& $ff -hide_banner -nostdin -i .\mix-v01.mp4 -map 0:a:0 -af ebur128=peak=true -f null -
& $ff -hide_banner -nostdin -i .\mix-v01.mp4 -an -vf 'blackdetect=d=0.15:pix_th=0.10,freezedetect=n=-50dB:d=1' -f null -
```

## 工程交接

已有结构优先。多镜、多轮或换工具时在项目建 `handoff.md`，按下面字段写最新事实。简单任务直接在答复说明即可。只读、只给方案或只审一镜按指定范围停。资料不足不假定用户同意发往其他 AI 或外部服务。

```text
目标与停止点 | 交付格式、尺寸、fps、时长、语言、声音、大小上限
用户已确认 | 已锁定镜头、未决问题、不能改变的内容
工程版本 | 主入口、相对路径、工具实测版本、复现命令
输入与授权 | 素材代号、授权范围、能否外发、不含任何凭据
镜头清单 | S01 [起帧,出帧) | 状态变化 | 文件与版本 | 待改/已验
验收记录 | 文件、实测规格、问题时间码、已复验和未验项目
接续动作 | 下一个可执行步骤、阻塞条件和可独立完成的部分
```

接手时先核对现存文件、当前用户指令和已确认节点，区分源文件与成片。多工具间传明确的帧区间、色彩、透明约定和声轨，不让两个程序同时写同一输出。禁止将尚未审核的成片标为已交付。
