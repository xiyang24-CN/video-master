"""Video Master 的本地工具。只使用标准库，命令按需调用独立运行时。"""
import argparse
import json
import math
import os
import shutil
import subprocess
import sys
import tempfile
sys.dont_write_bytecode = True
import studio
from fractions import Fraction
from hashlib import sha256
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LIB = ROOT / "references/library"
RT = Path(os.environ.get("VM_RUNTIME",ROOT.parent/"video-master-runtime")).expanduser().resolve()
NODE = RT / "node_modules"
HF = NODE / "hyperframes/bin/hyperframes.mjs"
GSAP = NODE / "gsap/dist/gsap.min.js"
def binary(name):
    exe=name+(".exe" if os.name=="nt" else "")
    local=RT/"bin"/exe
    return local if local.is_file() else Path(shutil.which(exe) or local)
FF = binary("ffmpeg")
PROBE = binary("ffprobe")

def load(file):
    return json.loads(file.read_text(encoding="utf8"))

def show(data):
    print(json.dumps(data, ensure_ascii=False, indent=2, allow_nan=False))

def lookup(a):
    if a.kind in ("style", "motion"):
        key = a.term.lstrip("#").zfill(2 if a.kind == "style" else 3)
        row = load(LIB / "catalog.json")[a.kind + ("s" if a.kind == "style" else "")].get(key)
        if not row:
            if a.kind=="style" and key in studio.STYLES:
                show(studio.STYLES[key])
                return
            raise ValueError("编号不存在。style 01–66，motion 001–264")
        if a.kind=="style":
            row={**studio.STYLES[key],**row}
        show({"id":key, **row, "path":str(LIB / row["path"])})
        return
    source = load(LIB / "video-prompt-pro/source/prompts.json")
    topics = {x["slug"]: x["titleZh"] for x in source["topics"]}
    rows = []
    for p in source["prompts"]:
        if p["kind"] != a.media:
            continue
        title = topics.get(p["topicSlug"],"未分类")
        fields = [p["slug"], p["topicSlug"] or "", title, p["titleZh"], p["titleEn"], *p["tagsZh"], *p["tagsEn"]]
        score = sum(10 if a.term.lower()==x.lower() else int(a.term.lower() in x.lower()) for x in fields)
        if score:
            row = {k:p[k] for k in ("slug","kind","ratio","titleZh","tagsZh")}
            if a.detail:
                row["prompt"] = p["promptZh"] or p["promptEn"]
            rows.append((score,{**row,"topic":title}))
    show([item for _,item in sorted(rows,key=lambda x:-x[0])[:2]])

def run(*cmd):
    result = subprocess.run([str(s) for s in cmd], capture_output=True, encoding="utf8", errors="replace")
    if result.returncode:
        raise ValueError(result.stderr[-1500:] or "工具执行失败")
    return result.stdout

def browser():
    paths = [Path(os.environ.get(key,"C:/Program Files")) / app
             for key in ("PROGRAMFILES","PROGRAMFILES(X86)") for app in
             ("Google/Chrome/Application/chrome.exe","Microsoft/Edge/Application/msedge.exe")]
    explicit=os.environ.get("HYPERFRAMES_BROWSER_PATH")
    if explicit: paths.insert(0,Path(explicit))
    paths.extend(Path(x) for k in ("google-chrome","chromium","msedge") if (x:=shutil.which(k)))
    paths.append(Path("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"))
    return next((p for p in paths if p.is_file()),None)

def doctor():
    manifest = load(LIB / "origins.json")
    bad = [k for k,v in manifest.items() if not (LIB/k).is_file() or sha256((LIB/k).read_bytes()).hexdigest()!=v["sha256"]]
    info = {"root":str(ROOT),"version":"2.0","sources":len(manifest),"failed":bad,"browser":str(browser()),"gsap":GSAP.is_file(),
            "styles":len(studio.STYLES),"studio":len(studio.STYLES)==66 and all((studio.ASSETS/file).is_file() for file in ("studio.html","director.js","art.js","ui.js")),
            "preferences":str(studio.DB),"preferences_schema":studio.read()["version"]}
    for k,cmd in {"node":["node","--version"],"hyperframes":["node",HF,"--version"],
                  "ffmpeg":[FF,"-version"],"ffprobe":[PROBE,"-version"]}.items():
        try:
            info[k]=run(*cmd).splitlines()[0]
        except (ValueError,OSError,IndexError):
            info[k]=None
    show(info)
    return int(bool(bad) or not browser() or not all(v for k,v in info.items() if k!="failed"))

def scaffold(a):
    p=Path(a.dir)
    if not GSAP.is_file():
        raise ValueError("找不到本地 GSAP")
    p.mkdir(parents=True, exist_ok=False)
    (p/"assets").mkdir()
    shutil.copyfile(GSAP,p/"assets/gsap.min.js")
    shutil.copyfile(ROOT/"assets/index.html",p/"index.html")
    print(p.resolve())

def media(src):
    p=Path(src).resolve(strict=True)
    if not p.is_file():
        raise ValueError("仅接受本地文件")
    return p

def metadata(p):
    d=json.loads(run(PROBE,"-v","error","-protocol_whitelist","file","-show_streams","-show_format","-of","json",p))
    videos=[v for v in d["streams"] if v["codec_type"]=="video" and not v.get("disposition",{}).get("attached_pic")]
    if not videos:
        raise ValueError("没有视频流")
    v=videos[0]
    audio=[s for s in d["streams"] if s["codec_type"]=="audio"]
    dur=float(v.get("duration") or d["format"].get("duration",0))
    if not (dur>0 and math.isfinite(dur)):
        raise ValueError("时长未知或异常")
    fps=v.get("avg_frame_rate","0/0")
    if fps in ("0/0","0/1"): fps=v.get("r_frame_rate","0/1")
    return dict(width=v["width"],height=v["height"],seconds=dur,fps=float(Fraction(fps)),
                codec=v["codec_name"],pixel_format=v.get("pix_fmt"),audio=[s["codec_name"] for s in audio],
                bytes=p.stat().st_size,container=d["format"]["format_name"])

def check(a):
    p=media(a.src)
    d=metadata(p)
    errors=[]
    for k in ("width","height","fps","seconds","codec"):
        val=getattr(a,k)
        if val is None: continue
        tol={"seconds":max(.05,1/max(d["fps"],1)),"fps":.005}.get(k)
        if (abs(d[k]-val)>tol if tol else d[k]!=val):
            errors.append(f"{k} 预期 {val}，实际 {d[k]}")
    if a.audio and bool(d["audio"])!=(a.audio=="yes"): errors.append("音轨数量与约定不符")
    if a.max_bytes and d["bytes"]>a.max_bytes: errors.append("文件超过体积限制")
    if p.suffix.lower()==".gif" and (d["codec"]!="gif" or d["audio"]): errors.append("GIF 格式错误")
    if p.suffix.lower()==".mp4" and "mp4" not in d["container"].split(","): errors.append("MP4 容器错误")
    run(FF,"-nostdin","-v","error","-xerror","-protocol_whitelist","file","-i",p,
        "-map","0:V:0","-map","0:a?","-f","null","-")
    show({**d,"decoded":True,"errors":errors,"technical_pass":not errors,"visual_review":"pending"})
    return int(bool(errors))

def export(a):
    p=media(a.src)
    out=Path(a.out).absolute()
    if out.exists(): raise ValueError("输出已存在，请使用新文件名")
    ff=[FF,"-v","error","-nostdin","-n","-protocol_whitelist","file","-i",p]
    if a.cmd=="sheet":
        if out.suffix.lower()!=".png": raise ValueError("接触表请用 .png")
        dur=metadata(p)["seconds"]
        vf=f"fps=12/{dur}:round=near,scale=320:-2,tile=4x3:nb_frames=12:padding=3:color=0x252525"
        run(*ff,"-vf",vf,"-frames:v","1",out)
    else:
        if out.suffix.lower()!=".gif": raise ValueError("输出请用 .gif")
        if not (1<=a.fps<=50 and 16<=a.width<=4096): raise ValueError("宽度 16–4096，帧率 1–50")
        filt=f"fps={a.fps},scale={a.width}:-1:flags=lanczos"
        with tempfile.TemporaryDirectory() as tmp:
            palette=Path(tmp)/"palette.png"
            run(*ff,"-vf",filt+",palettegen=stats_mode=diff","-frames:v","1",palette)
            run(*ff,"-i",palette,"-filter_complex",f"[0:V:0]{filt}[v];[v][1:v]paletteuse=dither=sierra2_4a",
                "-an","-loop","0",out)
    if not out.is_file() or not out.stat().st_size: raise ValueError("输出为空")
    show({"file":str(out),"bytes":out.stat().st_size})

def main():
    os.environ.update(HYPERFRAMES_NO_TELEMETRY="1",HYPERFRAMES_FFMPEG_PATH=str(FF),
                      HYPERFRAMES_FFPROBE_PATH=str(PROBE),PATH=str(FF.parent)+os.pathsep+os.environ["PATH"])
    if browser(): os.environ["HYPERFRAMES_BROWSER_PATH"]=str(browser())
    if sys.argv[1:2]==["hf"]:
        return subprocess.call(["node",str(HF),*sys.argv[2:]])
    cli=argparse.ArgumentParser(description="Video Master | 原生 HyperFrames 用 hf --help")
    sub=cli.add_subparsers(dest="cmd",required=True)
    studio.register(sub)
    sub.add_parser("doctor").set_defaults(fn=lambda a:doctor())
    q=sub.add_parser("lookup")
    q.add_argument("kind",choices=["style","motion","prompt"])
    q.add_argument("term")
    q.add_argument("--media",choices=["image","video"],default="video")
    q.add_argument("--detail",action="store_true")
    q.set_defaults(fn=lookup)
    q=sub.add_parser("new")
    q.add_argument("dir")
    q.set_defaults(fn=scaffold)
    q=sub.add_parser("check")
    q.add_argument("src")
    for k,typ in [("width",int),("height",int),("max-bytes",int),("fps",float),("seconds",float),("codec",str)]:
        q.add_argument("--"+k,type=typ)
    q.add_argument("--audio",choices=["yes","no"])
    q.set_defaults(fn=check)
    for k in ("sheet","gif"):
        q=sub.add_parser(k)
        q.add_argument("src")
        q.add_argument("out")
        if k=="gif":
            q.add_argument("--fps",type=int,default=15)
            q.add_argument("--width",type=int,default=640)
        q.set_defaults(fn=export)
    a=cli.parse_args()
    return a.fn(a)

if __name__=="__main__":
    try:
        sys.exit(main())
    except (OSError,ValueError,ZeroDivisionError,KeyError) as e:
        print(f"未通过：{e}",file=sys.stderr)
        sys.exit(2)
