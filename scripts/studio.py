"""导演选片、本机偏好与离线交接。"""
import json
import os
import re
import secrets
import subprocess
import tempfile
import time
from contextlib import contextmanager
from http.server import HTTPServer,BaseHTTPRequestHandler
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
ASSETS=ROOT/'assets/studio'
DB=ROOT.parent/'video-master-data'/'preferences.json'
CAT=json.loads((ASSETS/'styles.json').read_text(encoding='utf8'))
STYLES={x['id']:x for x in CAT['styles']}
SCOPES=['全局',*CAT['scenes']]
OPTIONS=CAT['options']
FIELDS=['style','layout','material','camera','palette','sound','level','mode','brand','avoid']
def fmt(data):
    return json.dumps(data,ensure_ascii=False,indent=2)

def validate(values):
    if not isinstance(values,dict) or not values.keys()<=set(FIELDS):
        raise ValueError("只接受指定的审美字段")
    for key,v in values.items():
        if key=='avoid':
            valid=isinstance(v,list) and len(v)<=63 and all(isinstance(i,str) and i in STYLES for i in v)
        elif key=='brand':
            valid=isinstance(v,str) and bool(re.fullmatch('#[a-fA-F0-9]{6}',v))
        elif key=='level':
            valid=type(v) is int and v in OPTIONS[key]
        else:
            valid=isinstance(v,str) and v in OPTIONS.get(key,STYLES)
        if not valid: raise ValueError('无效偏好字段 '+key)
    if values.get('style') in values.get('avoid',[]): raise ValueError('首选风格不能同时排除')
    return values

def read():
    state=json.loads(DB.read_text(encoding='utf8')) if DB.exists() else {'version':2,'revision':0,'profiles':{}}
    if not isinstance(state,dict) or set(state)!={'version','revision','profiles'} or state['version']!=2 or type(state['revision']) is not int or not isinstance(state['profiles'],dict):
        raise ValueError('偏好库版本或结构错误，保留原件')
    for k,v in state['profiles'].items():
        if k not in SCOPES: raise ValueError('未知的偏好范围')
        validate(v)
    return state

@contextmanager
def exclusive():
    DB.parent.mkdir(exist_ok=True,parents=True)
    with DB.with_suffix('.lock').open('a+b') as f:
        if os.name=='nt':
            import msvcrt
            f.seek(0)
            msvcrt.locking(f.fileno(),msvcrt.LK_NBLCK,1)
        else:
            import fcntl
            fcntl.flock(f.fileno(),fcntl.LOCK_EX|fcntl.LOCK_NB)
        yield

def commit(scope,values,action,revision):
    if scope not in SCOPES or action not in ['set','replace','clear']:
        raise ValueError('无法识别偏好操作')
    with exclusive():
        state=read()
        if state['revision']!=revision: raise ValueError('其他窗口已更新偏好，请重新读取后再提交')
        profiles=state['profiles']
        if action=='clear':
            profiles.pop(scope,None)
        else:
            validate(values)
            if not values: raise ValueError('请选择需要保存的字段')
            profiles[scope]=validate({**(profiles.get(scope,{}) if action=='set' else {}),**values})
        state['revision']+=1
        with tempfile.NamedTemporaryFile('w',encoding='utf8',dir=DB.parent,delete=False) as f:
            f.write(fmt(state)+'\n')
            f.flush()
            os.fsync(f.fileno())
        os.replace(f.name,DB)
        return state

def prefs(a):
    if a.action=='show':
        state=read()
    else:
        if not a.confirm or a.revision is None or not a.scope:
            raise ValueError('保存或清除前需明确授权，指定 --scope 范围、--confirm 和 --revision 当前版本号')
        if a.action=='clear' and a.items: raise ValueError('clear 仅适用于整个范围，不能指定单个字段')
        values={}
        for pair in a.items:
            k,sep,v=pair.partition('=')
            if not sep: raise ValueError('偏好参数格式为 字段=值')
            values[k]=int(v) if k=='level' else ([s for s in v.split(',') if s] if k=='avoid' else v)
        state=commit(a.scope,values,a.action,a.revision)
    print(fmt(state))

def page(config):
    html=(ASSETS/'studio.html').read_text(encoding='utf8')
    for name in ['art.js','director.js','ui.js']:
        html=html.replace('/*'+name+'*/',(ASSETS/name).read_text(encoding='utf8'))
    html=html.replace('/*DATA*/',fmt({**CAT,**config}).replace('<',r'\u003c').replace('>',r'\u003e').replace('&',r'\u0026'))
    return html.encode('utf8')

def guide(a):
    ids=a.pick or []
    if ids and (len(set(ids))!=len(ids) or not 3<=len(ids)<=5): raise ValueError('手动推荐须指定 3–5 个不同的风格编号')
    state=read() if not a.neutral else {'profiles':{}}
    config={'topic':a.topic[:160],'scene':a.scene,'picks':ids,'count':a.count,'profiles':state['profiles'],'mode':a.mode}
    result=subprocess.run(['node',str(ASSETS/'director.js')],input=json.dumps({**CAT,**config}),encoding='utf8',capture_output=True,check=False)
    if result.returncode: raise ValueError('推荐器启动失败，请检查 Node 和 director.js')
    plan=json.loads(result.stdout)
    if a.out:
        # 只带本次已解析的选择，其他范围的偏好不随项目流转。
        config.pop('profiles')
        config['initial']=plan
        if Path(a.out).suffix.lower()!='.html': raise ValueError('选片页请使用 .html 文件名')
        with open(a.out,'xb') as f: f.write(page(config))
    plan['cards']=[STYLES[i] for i in plan['ids']]
    print(fmt(plan))

def serve(a):
    import webbrowser
    token=secrets.token_urlsafe(32)
    content=page({'topic':a.topic[:160],'live':True})
    class Handler(BaseHTTPRequestHandler):
        def log_message(self,*args): pass
        def reply(self,code,data=b'',mime='application/json'):
            self.send_response(code)
            self.send_header('Content-Type',mime+'; charset=utf-8')
            self.send_header('Content-Length',str(len(data)))
            self.send_header('Cache-Control','no-store')
            self.send_header('X-Frame-Options','DENY')
            self.send_header('Referrer-Policy','no-referrer')
            self.send_header('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; img-src data: blob:; frame-ancestors 'none'")
            self.end_headers()
            self.wfile.write(data)
        def do_GET(self):
            if self.headers.get('Host')!=host or self.path!='/': return self.reply(404)
            self.reply(200,content,'text/html')
        def do_POST(self):
            if self.headers.get('Host')!=host or self.headers.get('Origin')!='http://'+host or self.path!='/prefs' or self.headers.get('X-VM-Key')!=token:
                return self.reply(403)
            try:
                n=int(self.headers.get('Content-Length',0))
                if not 0<n<=4096: raise ValueError('数据大小异常')
                body=json.loads(self.rfile.read(n))
                if not isinstance(body,dict): raise ValueError('错误格式')
                if body.get('action')=='show': value=read()
                elif body.get('confirm') is True: value=commit(body['scope'],body.get('values',{}),body['action'],body['revision'])
                else: raise ValueError('需要确认')
                self.server.last=time.monotonic()
                self.reply(200,fmt(value).encode())
            except (OSError,KeyError,ValueError,TypeError) as err:
                msg=str(err) if type(err) is ValueError else '偏好库不可写或数据异常，请检查文件与权限'
                self.reply(409,fmt({'error':msg}).encode())
    with HTTPServer(('127.0.0.1',0),Handler) as srv:
        host='127.0.0.1:'+str(srv.server_port)
        srv.timeout=2
        srv.last=time.monotonic()
        print('Video Master 2.0 | 仅本机，最后一次读写偏好 60 分钟后关闭。按 Ctrl+C 退出。',flush=True)
        webbrowser.open('http://'+host+'/#'+token)
        try:
            while time.monotonic()-srv.last<3600: srv.handle_request()
        except KeyboardInterrupt: pass

def register(sub):
    q=sub.add_parser('guide',help='推荐方案并可生成独立 HTML 选片页')
    q.add_argument('topic')
    q.add_argument('--pick',nargs='+',choices=STYLES)
    q.add_argument('--scene',choices=CAT['scenes'])
    q.add_argument('--count',type=int,choices=(3,4,5),default=3)
    q.add_argument('--mode',choices=OPTIONS['mode'])
    q.add_argument('--neutral',action='store_true')
    q.add_argument('--out')
    q.set_defaults(fn=guide)
    q=sub.add_parser('studio',help='打开本机交互式选片与偏好管理')
    q.add_argument('topic',nargs='?',default='人工智能改变未来')
    q.set_defaults(fn=serve)
    q=sub.add_parser('prefs',help='查看、更新或清除指定范围的本机审美偏好')
    q.add_argument('action',choices=['show','set','replace','clear'])
    q.add_argument('items',nargs='*')
    q.add_argument('--scope',choices=SCOPES)
    q.add_argument('--revision',type=int)
    q.add_argument('--confirm',action='store_true')
    q.set_defaults(fn=prefs)
