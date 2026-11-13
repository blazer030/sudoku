import re, json, sys, os
SRC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'round1')+'/'
NAMES=['play','plus','stats','wand','gear','back','clock','undo','pencil','bulb','eraser','palette','gamepad','language','info','chevron']
def balanced(text,opening):
    # Takes the element from its opening tag to the tag that closes it, across lines.
    start=text.index(opening); depth=0; position=start
    while True:
        nxt_open=text.find('<div',position); nxt_close=text.find('</div>',position)
        if nxt_open!=-1 and nxt_open<nxt_close:
            depth+=1; position=nxt_open+4
        else:
            depth-=1; position=nxt_close+6
            if depth==0: return text[start:position]

out={}
for f in ['Pixel','Cyber','Ink','Chalk','Blueprint','Aurora']:
    s=open(SRC+f+'.dc.html').read()
    helmet=s.split('<helmet>')[1].split('</helmet>')[0]
    links=helmet.split('<style>')[0].strip()
    css=helmet.split('<style>')[1].split('</style>')[0]
    parts=css.split('\n\n')
    base=parts[1]
    style='\n\n'.join(p for p in parts[2:] if p.strip())
    body=s.split('</helmet>')[1].split('<script type="text/x-dc"')[0]
    icons=[]
    for i in re.findall(r'<svg class="ic".*?</svg>',body):
        if i not in icons: icons.append(i)
    assert len(icons)==16
    def between(a,b,text=body):
        i=text.index(a)+len(a); j=text.index(b,i); return text[i:j]
    d={}
    d['links']=links; d['base']=base; d['css']=style
    d['icons']=dict(zip(NAMES,icons))
    d['bgfx']=re.search(r'<div class="bgfx".*?\n',body).group(0).strip()
    d['homeDecor']=between('<div class="screen home">','<div class="brand">').strip()
    d['mark']=balanced(body,'<div class="mark"')
    d['boardPre']=between('<div class="boardwrap">','<div class="board">').strip()
    board=between('<div class="board">','<div class="gap20">')
    cellsEnd=board.index('</sc-for>',board.index('<span class="fxl"'))+len('</sc-for>')
    loop=board[:cellsEnd]
    d['cellLoop']=loop.strip()
    d['boardPost']=board[cellsEnd:].strip()
    d['overlay']=re.search(r'<div class="overlay".*?\n',body).group(0).strip()
    d['swatches']=between('<div class="swatches">','</div>').strip()
    for key in ['bgfx','homeDecor','mark','boardPre','overlay']:
        value=d[key]
        assert value.count('<div')==value.count('</div>') and value.count('<svg')==value.count('</svg>'), (f,key)
    out[f]=d
json.dump(out,open('parts.json','w'),ensure_ascii=False,indent=1)
for f,d in out.items():
    print(f, {k:len(v) for k,v in d.items() if isinstance(v,str)})
    print('  cellLoop:',d['cellLoop'][-300:])
    print('  boardPost:',d['boardPost'][:300])
