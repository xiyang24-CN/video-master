from pathlib import Path
import json,sys,subprocess,tempfile,shutil,zipfile
src=Path(__file__).resolve().parents[1]
def cli(*args,rc=0):
    p=subprocess.run([sys.executable,'-X','utf8',str(vm),*args],capture_output=True,encoding='utf8')
    assert p.returncode==rc,(args,p.returncode,p.stderr[:300])
    return json.loads(p.stdout) if p.stdout else None
with tempfile.TemporaryDirectory() as tmp:
    root=Path(tmp)/'video-master'
    shutil.copytree(src,root,ignore=shutil.ignore_patterns('.git','node_modules','__pycache__'))
    vm=root/'scripts/vm.py'
    assert cli('prefs','show')['profiles']=={}
    assert cli('guide','人工智能改变未来')['ids']==['10','16','24']
    assert cli('guide','汽车发布会')['ids'][0]=='25'
    assert cli('guide','茶文化')['ids'][0]=='52'
    assert cli('guide','古代数学')['ids'][0]=='54'
    assert cli('guide','游戏','--mode','导演')['selection']['mode']=='导演'
    assert len(cli('guide','产品','--count','5')['ids'])==5
    cli('prefs','set','level=2','--scope','全局','--revision','0',rc=2)
    cli('prefs','set','level=0','--scope','全局','--revision','0','--confirm',rc=2)
    cli('prefs','set','brand=bad','--scope','全局','--revision','0','--confirm',rc=2)
    cli('prefs','set','level=2','style=16','avoid=12,24','--scope','全局','--revision','0','--confirm')
    cli('prefs','set','level=1','--scope','科技','--revision','0','--confirm',rc=2)
    cli('prefs','set','level=4','material=28','--scope','科技','--revision','1','--confirm')
    cli('prefs','set','palette=品牌配色','brand=#8d99af','--scope','人文','--revision','2','--confirm')
    html=Path(tmp)/'guide.html'
    out=cli('guide','人工智能改变未来','--out',str(html))
    assert out['selection']['style']=='16' and out['selection']['level']==4 and out['selection']['material']=='28' and '24' not in out['ids']
    assert '#8d99af' not in html.read_text(encoding='utf8')
    cli('guide','相同文件','--out',str(html),rc=2)
    assert cli('guide','风景')['selection']['level']==2
    assert cli('guide','科技 L5 无声 极光玻璃')['selection']['level']==5
    assert cli('guide','科技 L5 无声 极光玻璃')['selection']['sound']=='纯视觉无声'
    assert cli('guide','科技 L5 无声 极光玻璃')['selection']['style']=='10'
    assert '10' not in cli('guide','人工智能 不要极光玻璃')['ids']
    assert cli('guide','科技','--neutral')['ids']==['10','16','24']
    cli('prefs','clear','--confirm','--revision','3',rc=2)
    assert '科技' not in cli('prefs','clear','--scope','科技','--confirm','--revision','3')['profiles']
    assert cli('guide','科技')['selection']['level']==2
    assert cli('lookup','style','66')['name']=='运动竞技'
    cli('lookup','style','67',rc=2)
    safe=Path(tmp)/'safe.html'
    cli('guide','<'+"/script><script>BAD",'--out',str(safe))
    assert '</script><script>BAD' not in safe.read_text(encoding='utf8')
    print('PASS default, scenes, guidance, scoped preferences, stale write, consent, current overrides, no private spill, local escape and overwrite protection')
