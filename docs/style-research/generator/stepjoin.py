# The live board for lesson-sequential-highlight: a lesson step whose cells light up in the order its text tells them,
# with two candidate join effects per style for the owner to pick from. The board is the app's own: the lesson board
# of X-Wing's caseOne as the running app draws it (stepjoin/board-*.html, captured from the dev build), styled by the
# app's built stylesheet, rewritten to live inside the artboard (its :root, html and body become the panel's wrappers,
# viewport units a 390x844 phone's, and media queries are settled for that phone).
# Run: python3 stepjoin.py <project dir> <the app's built index-*.css>
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PROJECT = sys.argv[1]
APP_CSS = sys.argv[2]
DATA = os.path.join(HERE, 'stepjoin')

PHONE_WIDTH = 390
PHONE_HEIGHT = 844
BEAT_MS = 700
PANEL_HEIGHT = 486
BOARD_WIDTH = 900
BLUEPRINT_HASH_CAPTURED = 'cd504cc3'
BLUEPRINT_HASH_BUILT = '2e51fced'

# ---------------------------------------------------------------------------------------------------------------
# The app's stylesheet, moved from the document into the panel


def evaluate_media(prelude):
    """True to unwrap, False to drop, None to keep the query as it is."""
    query = prelude[len('@media'):].strip()
    known, unknown = [], False
    for condition in re.findall(r'\(([^()]*)\)', query):
        match = re.match(r'\s*(min|max)-(width|height)\s*:\s*([\d.]+)(px|rem)\s*$', condition)
        if not match:
            unknown = True
            continue
        bound, axis, value, unit = match.groups()
        size = float(value) * (16 if unit == 'rem' else 1)
        actual = PHONE_WIDTH if axis == 'width' else PHONE_HEIGHT
        known.append(actual >= size if bound == 'min' else actual <= size)
    if ' or ' in query or ',' in query:
        return None
    if known and not all(known):
        return False
    if unknown:
        return None
    return True


def rewrite_selector(selector):
    selector = selector.replace(':root', '.lsh-root')
    selector = re.sub(r'(?<![\w\-.#\\=:"\'])html(?![\w\-\\])', '.lsh-root', selector)
    selector = re.sub(r'(?<![\w\-.#\\=:"\'])body(?![\w\-\\])', '.lsh-body', selector)
    return selector


def rewrite_units(declaration):
    parts = re.split(r'(url\([^)]*\))', declaration)
    for index in range(0, len(parts), 2):
        parts[index] = re.sub(r'(?<![\w.\-#\\])(-?\d*\.?\d+)(vw|vh|dvh|svh|lvh|vmax|vmin)(?![\w-])',
                              lambda match: f'calc({match.group(1)}*var(--lsh-{match.group(2)}))', parts[index])
    return ''.join(parts)


def rewrite_css(css, assets):
    output, stack, buffer = [], [], []
    quote, depth, index = None, 0, 0

    def dropping():
        return 'drop' in stack

    def emit(text):
        if not dropping():
            output.append(text)

    while index < len(css):
        character = css[index]
        if quote:
            buffer.append(character)
            if character == '\\':
                buffer.append(css[index + 1])
                index += 1
            elif character == quote:
                quote = None
        elif character in '"\'':
            quote = character
            buffer.append(character)
        elif character == '\\':
            buffer.append(css[index:index + 2])
            index += 1
        elif character == '(':
            depth += 1
            buffer.append(character)
        elif character == ')':
            depth -= 1
            buffer.append(character)
        elif depth == 0 and character == '{':
            prelude = ''.join(buffer).strip()
            buffer = []
            parent = stack[-1] if stack else None
            if parent == 'keyframes':
                stack.append('frame')
                emit(prelude + '{')
            elif prelude.startswith('@media'):
                verdict = evaluate_media(prelude)
                if verdict is False:
                    stack.append('drop')
                elif verdict is True:
                    stack.append('unwrap')
                else:
                    stack.append('at')
                    emit(prelude + '{')
            elif re.match(r'@(-webkit-)?keyframes', prelude):
                stack.append('keyframes')
                emit(prelude + '{')
            elif prelude.startswith('@'):
                stack.append('at')
                emit(prelude + '{')
            else:
                stack.append('rule')
                emit(rewrite_selector(prelude) + '{')
        elif depth == 0 and character in ';}':
            text = ''.join(buffer)
            buffer = []
            if text.strip():
                emit(rewrite_units(text) + (';' if character == ';' else ''))
            if character == '}':
                kind = stack.pop()
                if kind not in ('drop', 'unwrap') and not dropping():
                    output.append('}')
        else:
            buffer.append(character)
        index += 1

    result = ''.join(output)
    for name, url in assets.items():
        result = result.replace(f'url(/assets/{name})', f'url({url})')
    leftover = re.findall(r'url\(/assets/[^)]*\)', result)
    assert not leftover, leftover
    return result


# ---------------------------------------------------------------------------------------------------------------
# The two cells that join, R1C3 then R7C7, and blueprint's frame, which points at the first lit cell

PATTERN_BACKGROUND = 'bg-cell-pattern'
ANSWER_BACKGROUND = 'bg-primary-light ring-2 ring-inset ring-primary'
JOINING = [(0, 2), (6, 6)]


def template_board(html):
    html = html.replace('<!--v-if-->', '').replace('<!---->', '')
    html = html.replace(f'data-v-{BLUEPRINT_HASH_CAPTURED}', f'data-v-{BLUEPRINT_HASH_BUILT}')
    for row, column in JOINING:
        name = f'c{row}{column}'
        pattern = re.compile(r'<div class="' + re.escape(ANSWER_BACKGROUND) + r' ([^"]*)"([^>]*?) data-variant="answer"([^>]*?data-testid="lesson-cell-'
                             + f'{row}-{column}' + r'"[^>]*)>')
        html, count = pattern.subn(lambda match: f'<div class="{{{{cand.{name}.background}}}} {match.group(1)}"{match.group(2)} '
                                   f'data-variant="{{{{cand.{name}.variant}}}}" data-step-joining="{{{{cand.{name}.joining}}}}"{match.group(3)}>', html)
        assert count == 1, (name, count)
    for axis, label in (('column', 'C3'), ('row', 'R1')):
        pattern = re.compile(r'<span ([^>]*data-axis="' + axis + r'") data-target="true">' + label + '</span>')
        match = pattern.search(html)
        if match:
            html = html.replace(match.group(0), f'<sc-if value="{{{{cand.hasTarget}}}}" hint-placeholder-val="{{{{true}}}}">{match.group(0)}</sc-if>'
                                f'<sc-if value="{{{{cand.noTarget}}}}" hint-placeholder-val="{{{{false}}}}"><span {match.group(1)}>{label}</span></sc-if>')
    callout = re.search(r'<span [^>]*class="blueprint-callout"[^>]*>.*?</span></span>', html)
    if callout:
        html = html.replace(callout.group(0), f'<sc-if value="{{{{cand.hasTarget}}}}" hint-placeholder-val="{{{{true}}}}">{callout.group(0)}</sc-if>')
    return html


# ---------------------------------------------------------------------------------------------------------------
# The candidates

PAPER_CIRCLE = ("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath d='M30 7.5C23 3.5 11 4.5 6 11.5S3.5 29 11 33.5 30 37.5 35 30 37 13 27 6.8' "
                "fill='none' stroke='currentColor' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E\") 50%/100% 100% no-repeat")

# Owner, 2026-11-13: a lit cell's frame (its ring, outline, cursor, 圓相) waits until its join effect has run, so it lands
# when the effect ends. The background still changes as the cell joins, so the cell reads as lit throughout. Where a frame
# is the cell's own box-shadow it waits by a delayed transition; where it is a pseudo-element, by an animation as long as
# the effect that keeps it at opacity 0. Effects that drew the frame themselves are shown beside as 對照 ('drawn').
# @J is the joining cell of this style and candidate, @K the start of its keyframes' names.

STYLES = [
    dict(id='minimal', label='極簡動態', hold='shadow', modes=[('淺色', False), ('深色', True)], candidates=[
        dict(name='收束光圈', ms=450, how='一圈主題色的框從格子外 1.35 倍處收進格子邊緣、邊收邊淡掉，收到邊緣時（450ms）格子自己的框接手出現。動畫在格子的 ::after。', css='''
@J::after{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;border-radius:inherit;box-shadow:0 0 0 2px var(--color-primary);animation:@Kring 450ms cubic-bezier(.2,.8,.2,1) both}
@J{position:relative}
@keyframes @Kring{0%{transform:scale(1.35);opacity:0}55%{transform:scale(1);opacity:1}100%{transform:scale(1);opacity:0}}
'''),
        dict(name='輕彈', ms=420, how='格子本身放大到 1.14 倍再回彈到原位（極簡的彈性曲線），蓋在鄰格上方；彈完（420ms）框才出現。動畫在格子本身。', css='''
@J{position:relative;z-index:2;animation:@Kpop 420ms cubic-bezier(.34,1.56,.64,1)}
@keyframes @Kpop{0%{transform:scale(1)}40%{transform:scale(1.14)}100%{transform:scale(1)}}
'''),
    ]),
    dict(id='tactile', label='實體方塊', hold='shadow', modes=[('淺色', False), ('深色', True)], candidates=[
        dict(name='按下回彈', ms=450, how='像手指按下一顆鍵：格子往下沉 3px、略縮，內側壓出陰影，再彈回；彈回（450ms）框才出現。動畫在格子本身與 ::after（內陰影）。', css='''
@J{position:relative;z-index:1;animation:@Kpress 450ms cubic-bezier(.3,.7,.4,1)}
@J::after{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;border-radius:inherit;box-shadow:inset 0 3px 7px rgba(0,0,0,.38);opacity:0;animation:@Kshade 450ms ease-out}
@keyframes @Kpress{0%{transform:none}35%{transform:translateY(3px) scale(.95)}100%{transform:none}}
@keyframes @Kshade{35%{opacity:1}100%{opacity:0}}
'''),
        dict(name='浮起落下', ms=520, how='格子先浮起 5px、放大 1.06 倍，底下落一塊陰影，再落回原位並輕輕一頓；落定（520ms）框才出現。動畫在格子本身與 ::before（陰影）。', css='''
@J{position:relative;z-index:2;animation:@Klift 520ms cubic-bezier(.3,.7,.4,1)}
@J::before{content:"";position:absolute;inset:2px;z-index:-1;pointer-events:none;border-radius:inherit;box-shadow:0 8px 14px rgba(0,0,0,.35);opacity:0;animation:@Kdrop 520ms ease-out}
@keyframes @Klift{0%{transform:none}40%{transform:translateY(-5px) scale(1.06)}75%{transform:translateY(1px) scale(1)}100%{transform:none}}
@keyframes @Kdrop{40%{opacity:1}100%{opacity:0}}
'''),
    ]),
    dict(id='paper', label='紙本筆記', hold=None, modes=[('淺色', False)], candidates=[
        dict(name='螢光筆劃過', ms=650, how='一道主題色螢光筆從左劃到右蓋過格子（前 45%），再淡掉。動畫在格子的 ::before，畫在格子內容下方。', css='''
@J{isolation:isolate}
@J::before{content:"";position:absolute;inset:22% -3px;z-index:-1;pointer-events:none;border-radius:3px 6px 4px 7px;background:color-mix(in srgb,var(--color-primary) 32%,transparent);rotate:-3deg;animation:@Kmarker 650ms ease-out both}
@keyframes @Kmarker{0%{clip-path:inset(0 100% 0 0);opacity:1}45%{clip-path:inset(0 0 0 0);opacity:1}100%{clip-path:inset(0 0 0 0);opacity:0}}
'''),
        dict(name='大圈收小', ms=600, how='鉛筆先在格子外繞一個大圈（1.45 倍，照筆順畫出），再縮進格子、淡掉，交給原本圈住候選數的小圈。動畫在格子的 ::before，用紙本現有的圈形遮罩。', css=f'''
@J{{isolation:isolate}}
@J::before{{content:"";position:absolute;inset:1px;z-index:-1;pointer-events:none;background-color:var(--color-primary);rotate:-4deg;-webkit-mask:{PAPER_CIRCLE};mask:{PAPER_CIRCLE};animation:@Kloop 600ms ease-out both}}
@keyframes @Kloop{{0%{{transform:scale(1.45);clip-path:inset(0 100% 0 0);opacity:.9}}50%{{transform:scale(1.45);clip-path:inset(0 0 0 0);opacity:.9}}100%{{transform:scale(.6);clip-path:inset(0 0 0 0);opacity:0}}}}
'''),
    ]),
    dict(id='pixel', label='8-bit 電玩', hold='cursor', modes=[('掌機', False), ('紅白機', True)], candidates=[
        dict(name='點陣掃入', ms=320, how='一塊前景色從格子頂端分四步（steps，每 80ms）往下掃滿整格，掃滿即消失；之後（320ms）四角的游標才出現、照常閃爍。動畫在格子的 ::after。', css='''
@J::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:var(--color-foreground);opacity:0;animation:@Kwipe 320ms steps(1,end)}
@keyframes @Kwipe{0%{opacity:.85;clip-path:inset(0 0 75% 0)}25%{opacity:.85;clip-path:inset(0 0 50% 0)}50%{opacity:.85;clip-path:inset(0 0 25% 0)}75%{opacity:.85;clip-path:inset(0 0 0 0)}100%{opacity:0}}
''', drawn=dict(name='游標跳入', ms=300, how='對照・動畫畫出框：格子四角的游標從外圈分三步（steps）跳進定位，之後照常閃爍。動畫在格子的 ::before（游標本身）。', css='''
@J::before{animation:@Kcursor 300ms steps(3,jump-end) both,pixel-blink 1000ms steps(2,jump-none) 300ms infinite}
@keyframes @Kcursor{from{inset:-19px}to{inset:-7px}}
''')),
        dict(name='反白閃兩下', ms=480, how='像方塊遊戲消行：整格反白閃兩下（沒有補間，每 120ms 換一次）；閃完（480ms）游標才出現。動畫在格子的 ::after。', css='''
@J::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:var(--color-foreground);opacity:0;animation:@Kflash 480ms steps(1,end)}
@keyframes @Kflash{0%{opacity:.85}25%{opacity:0}50%{opacity:.85}75%{opacity:0}100%{opacity:0}}
'''),
    ]),
    dict(id='cyber', label='賽博龐克', hold='shadow', modes=[('深色', True)], candidates=[
        dict(name='掃描鎖定', ms=420, how='一條帶光暈的黃色掃描線從格子頂端掃到底，掃完（420ms）黃框才出現。動畫在格子的 ::before。', css='''
@J{position:relative}
@J::before{content:"";position:absolute;left:-2px;right:-2px;top:0;height:2px;z-index:3;pointer-events:none;background:var(--color-signal);box-shadow:0 0 8px var(--color-signal),0 0 2px var(--color-signal);animation:@Kscan 420ms cubic-bezier(.4,0,.6,1) both}
@keyframes @Kscan{0%{top:0;opacity:0}15%{opacity:1}85%{opacity:1}100%{top:calc(100% - 2px);opacity:0}}
'''),
        dict(name='故障閃入', ms=360, how='格子左右抖兩下（steps，沒有補間），同時一層青色切片錯位閃過；抖完（360ms）黃框才出現。動畫在格子本身與 ::before。', css='''
@J{position:relative;z-index:2;animation:@Kjitter 360ms steps(1,end)}
@J::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:color-mix(in srgb,var(--color-accent) 45%,transparent);opacity:0;animation:@Kslice 360ms steps(1,end)}
@keyframes @Kjitter{0%{transform:translate(-3px,0)}20%{transform:translate(3px,1px)}40%{transform:translate(-2px,-1px)}60%{transform:translate(1px,0)}80%,100%{transform:none}}
@keyframes @Kslice{0%{opacity:1;clip-path:inset(10% 0 62% 0);transform:translateX(4px)}20%{opacity:1;clip-path:inset(55% 0 20% 0);transform:translateX(-4px)}40%{opacity:1;clip-path:inset(30% 0 45% 0);transform:translateX(2px)}60%,100%{opacity:0}}
'''),
    ]),
    dict(id='ink', label='水墨和紙', hold='after', modes=[('淺色', False)], candidates=[
        dict(name='淡墨刷過', ms=500, how='一筆乾筆淡墨從左刷到右（帶飛白的細紋，前 60%），再淡掉；刷完（500ms）朱紅圓相才出現。動畫在格子的 ::before，畫在數字與候選數下方，紋理是靜態漸層，不用即時濾鏡。', css='''
@J{isolation:isolate}
@J::before{content:"";position:absolute;inset:24% -2px;z-index:-1;pointer-events:none;border-radius:40% 20% 30% 25%;background:linear-gradient(90deg,color-mix(in srgb,var(--color-foreground) 34%,transparent),color-mix(in srgb,var(--color-foreground) 12%,transparent));-webkit-mask:repeating-linear-gradient(0deg,#000 0 2px,rgba(0,0,0,.35) 2px 3px);mask:repeating-linear-gradient(0deg,#000 0 2px,rgba(0,0,0,.35) 2px 3px);rotate:-2deg;animation:@Kbrush 500ms ease-out both}
@keyframes @Kbrush{0%{clip-path:inset(0 100% 0 0);opacity:1}60%{clip-path:inset(0 0 0 0);opacity:1}100%{clip-path:inset(0 0 0 0);opacity:0}}
''', drawn=dict(name='圓相落筆', ms=550, how='對照・動畫畫出框：朱紅圓相照一筆的方向從起筆處畫一圈畫出來（錐形遮罩掃過 360°），畫完即是原本的圓相。動畫在格子的 ::after（圓相本身）；角度用 @property 註冊。', css='''
@J::after{-webkit-mask:conic-gradient(from 200deg,#000 var(--ink-step-join-sweep),transparent 0);mask:conic-gradient(from 200deg,#000 var(--ink-step-join-sweep),transparent 0);animation:@Ksweep 550ms cubic-bezier(.5,0,.3,1) both}
@keyframes @Ksweep{from{--ink-step-join-sweep:0deg}to{--ink-step-join-sweep:360deg}}
''')),
        dict(name='墨暈', ms=650, how='一滴淡朱墨從格子中心暈開到格子外，邊暈邊淡；暈完（650ms）圓相才出現。動畫在格子的 ::before，畫在數字與候選數下方。', css='''
@J{isolation:isolate}
@J::before{content:"";position:absolute;inset:-6px;z-index:-1;pointer-events:none;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--color-primary) 34%,transparent) 0,color-mix(in srgb,var(--color-primary) 18%,transparent) 45%,transparent 70%);animation:@Kbleed 650ms ease-out both}
@keyframes @Kbleed{0%{transform:scale(.25);opacity:1}100%{transform:scale(1.25);opacity:0}}
'''),
    ]),
    dict(id='chalkboard', label='黑板粉筆', hold=None, modes=[('黑板', True), ('白板', False)], candidates=[
        dict(name='粉筆圈點', ms=650, how='老師用粉筆（白板是麥克筆）在格子上圈一圈：歪歪的圈照筆順畫出（前 55%），再淡掉。動畫在格子的 ::before（讓出 ::after 給方案 2 的框）；角度用 @property 註冊。', css='''
@J::before{content:"";position:absolute;inset:1px;z-index:4;pointer-events:none;border-radius:48% 52% 45% 55% / 55% 45% 52% 48%;box-shadow:inset 0 0 0 2.6px var(--color-primary);transform:rotate(-9deg);-webkit-mask:conic-gradient(from 300deg,#000 var(--chalkboard-step-join-sweep),transparent 0);mask:conic-gradient(from 300deg,#000 var(--chalkboard-step-join-sweep),transparent 0);animation:@Ksweep 650ms ease-out both}
@keyframes @Ksweep{0%{--chalkboard-step-join-sweep:0deg;opacity:1}55%{--chalkboard-step-join-sweep:360deg;opacity:1}100%{--chalkboard-step-join-sweep:360deg;opacity:0}}
'''),
        dict(name='粉塵拍落', ms=550, how='格子亮起時落下一撮粉筆灰：幾顆小點從格子上緣往下飄、散開、淡掉（白板是淡淡的墨點）。動畫在格子的 ::before。', css='''
@J::before{content:"";position:absolute;inset:-4px;z-index:3;pointer-events:none;background:radial-gradient(circle,var(--color-foreground) 0 1.2px,transparent 1.8px) 20% 18%/100% 100% no-repeat,radial-gradient(circle,var(--color-foreground) 0 1px,transparent 1.6px) 72% 10%/100% 100% no-repeat,radial-gradient(circle,var(--color-foreground) 0 1.4px,transparent 2px) 48% 30%/100% 100% no-repeat,radial-gradient(circle,var(--color-foreground) 0 .9px,transparent 1.5px) 85% 40%/100% 100% no-repeat,radial-gradient(circle,var(--color-foreground) 0 1.1px,transparent 1.7px) 12% 46%/100% 100% no-repeat,radial-gradient(circle,var(--color-foreground) 0 1px,transparent 1.6px) 60% 52%/100% 100% no-repeat;opacity:0;animation:@Kdust 550ms ease-out both}
@keyframes @Kdust{0%{transform:translateY(-8px) scale(.8);opacity:0}25%{opacity:.85}100%{transform:translateY(10px) scale(1.25);opacity:0}}
'''),
    ]),
    dict(id='blueprint', label='藍圖工程', hold='after', modes=[('藍曬圖', True), ('製圖紙', False)], candidates=[
        dict(name='十字定位', ms=450, how='兩條主題色十字線從格子外往中心收、對準格子，再淡掉，像量測對位；對準後（450ms）實線框才出現。動畫在格子的 ::before（跟數字出現時的十字線同一套語彙）。', css='''
@J::before{content:"";position:absolute;inset:-14px;z-index:4;pointer-events:none;background:linear-gradient(var(--color-primary),var(--color-primary)) 50% 0/1px 100% no-repeat,linear-gradient(var(--color-primary),var(--color-primary)) 0 50%/100% 1px no-repeat;animation:@Kcross 450ms cubic-bezier(.3,.7,.4,1) both}
@keyframes @Kcross{0%{transform:scale(1.8) rotate(45deg);opacity:0}55%{transform:scale(1) rotate(0deg);opacity:1}100%{transform:scale(.6) rotate(0deg);opacity:0}}
'''),
        dict(name='尺寸線展開', ms=450, how='格子上下各一條帶端點擋線的尺寸線，從中間往兩端分三步（steps）展開到格寬，再淡掉；量完（450ms）實線框才出現。動畫在格子的 ::before。', css='''
@J::before{content:"";position:absolute;inset:3px 3px;z-index:4;pointer-events:none;background:linear-gradient(var(--color-primary),var(--color-primary)) 0 2px/100% 1px no-repeat,linear-gradient(var(--color-primary),var(--color-primary)) 0 calc(100% - 2px)/100% 1px no-repeat,linear-gradient(var(--color-primary),var(--color-primary)) 0 0/1px 5px no-repeat,linear-gradient(var(--color-primary),var(--color-primary)) 100% 0/1px 5px no-repeat,linear-gradient(var(--color-primary),var(--color-primary)) 0 100%/1px 5px no-repeat,linear-gradient(var(--color-primary),var(--color-primary)) 100% 100%/1px 5px no-repeat;animation:@Kmeasure 450ms both}
@keyframes @Kmeasure{0%{transform:scaleX(.1);opacity:1;animation-timing-function:steps(3,jump-end)}67%{transform:scaleX(1);opacity:1;animation-timing-function:ease-out}100%{transform:scaleX(1);opacity:0}}
''', drawn=dict(name='三步吸附', ms=450, how='對照・動畫畫出框：格子的實線框從外面 9px 處分三步（steps）吸到定位，濃度跟著加深。動畫在格子的 ::after（框本身）。', css='''
@J::after{animation:@Ksnap 450ms steps(3,jump-end) both}
@keyframes @Ksnap{from{inset:-9px;opacity:.45}to{inset:3px;opacity:1}}
''')),
    ]),
    dict(id='aurora', label='極光玻璃', hold='shadow', modes=[('夜空', True), ('晨光', False)], candidates=[
        dict(name='光暈綻放', ms=600, how='主題色的柔光從格子中心綻放到格子外再退去，數字始終在光上面；退去時（600ms）光框才出現。動畫在格子的 ::before。', css='''
@J::before{content:"";position:absolute;inset:-10px;z-index:0;pointer-events:none;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--color-primary) 70%,transparent) 0,color-mix(in srgb,var(--color-primary) 25%,transparent) 45%,transparent 70%);animation:@Kbloom 600ms ease-out both}
@keyframes @Kbloom{0%{transform:scale(.3);opacity:0}30%{opacity:1}100%{transform:scale(1.3);opacity:0}}
'''),
        dict(name='光帶掃過', ms=650, how='一道極光色光帶斜斜地掃過整塊玻璃（左上到右下）；掃過（650ms）光框才出現。動畫在格子的 ::before，用極光的光帶顏色。', css='''
@J::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;border-radius:inherit;background:linear-gradient(115deg,transparent 30%,color-mix(in srgb,var(--color-aurora-ribbon-1) 80%,transparent) 45%,color-mix(in srgb,var(--color-aurora-ribbon-2) 80%,transparent) 55%,transparent 70%) 0 0/300% 100% no-repeat;animation:@Ksweep 650ms ease-in-out both}
@keyframes @Ksweep{0%{background-position:100% 0;opacity:1}80%{opacity:1}100%{background-position:0 0;opacity:0}}
'''),
    ]),
]

CANDIDATE_KEYS = 'ab'
REVEALS = ['after', 'drawn']

GLOBAL_EFFECT_CSS = '''
@property --ink-step-join-sweep{syntax:"<angle>";inherits:false;initial-value:360deg}
@property --chalkboard-step-join-sweep{syntax:"<angle>";inherits:false;initial-value:360deg}
'''

# Frames for the answer cell of the two styles that have none (owner, 2026-11-13: every style frames the lit cells, so the
# finished step still tells which cells the text is about). @F is that style's answer cell under this frame; @J<key> the
# joining cell of candidate <key> under it, for the candidates whose ending changes once there is a frame. A frame's
# endings are per reveal: 'after' is the owner's (the frame waits for the effect), 'drawn' the 對照 where the effect draws it.

PAPER_FRAME = ("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath d='M2.4 2.7C12 2 27 2.5 37.5 2.2C37.9 12 37.3 27 37.7 37.6C27 38 13 37.4 2.5 37.8C2.1 27 2.6 13 2.2 3.4' "
               "fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") 50%/100% 100% no-repeat")

FRAME_KEYS = ['none', 'one', 'two']
SHARED_NOTE = '框加在「亮起」（answer）這個共用標示上，所以提示模式、解題演示的盤面也會一起有框。'

PAPER_INTO_FRAME = '''
@Jb::before{animation-name:@Kinto}
@keyframes @Kinto{0%{transform:scale(1.45);clip-path:inset(0 100% 0 0);opacity:.9}50%{transform:scale(1.45);clip-path:inset(0 0 0 0);opacity:.9}100%{transform:scale(1);clip-path:inset(0 0 0 0);opacity:0}}
'''

FRAMES = {
    'paper': [
        dict(name='現況（不加框）', hold=None, how='現況：格子有標出的候選數時，整格的鉛筆圈關掉，只用粗筆圈住那個候選數；四格都是淡藍底，亮起的兩格只差底色深淺。', css='', endings={}),
        dict(name='鉛筆方框', hold='after', how='方案 1・鉛筆方框：沿格線手畫一個歪一點的方框，跟原本的圈同一支筆。畫在格子的 ::after（原本整格圈那一層，現在只有它關掉時才換成框），在候選數與它的小圈下方；線只占格子最外 0.5–2.7px。這一步的候選數 4 在格子左緣那一格，小圈的左邊會貼到框線，但框在下面、加上紙本原有的紙色光暈，數字和小圈都不會被蓋掉。', css=f'''
@F:has([data-note-highlight])::after{{content:"";inset:0;rotate:0deg;-webkit-mask:{PAPER_FRAME};mask:{PAPER_FRAME}}}
''', endings={
            ('b', 'after'): PAPER_INTO_FRAME,
            ('b', 'drawn'): PAPER_INTO_FRAME + '''
@Jb::after{animation:@Kframe 600ms ease-out both}
@keyframes @Kframe{0%,50%{clip-path:inset(0 100% 0 0)}100%{clip-path:inset(0 0 0 0)}}
''',
        }),
        dict(name='螢光筆邊', hold='shadow', how='方案 2・螢光筆邊：沿格子內緣一圈 3px、半透明的主題色，像拿螢光筆描了邊。畫在格子本身的 box-shadow（inset），在候選數與小圈下方；半透明，靠在左緣的候選數 4 和它的小圈疊在框上面，仍看得清楚。', css='''
@F{box-shadow:inset 0 0 0 3px color-mix(in srgb,var(--color-primary) 45%,transparent)}
''', endings={('b', 'after'): PAPER_INTO_FRAME, ('b', 'drawn'): PAPER_INTO_FRAME}),
    ],
    'chalkboard': [
        dict(name='現況（不加框）', hold=None, how='現況：亮起的格子只有一層淡黃底（黑板 8%、白板 15%，為了候選數好讀才調淡），加上候選數的粉筆圈；跟另外兩格的底色差很少。', css='', endings={}),
        dict(name='粉筆直框', hold='shadow', how='方案 1・粉筆直框：格子內緣一圈 2px 實線，黑板是黃粉筆、白板是麥克筆。畫在格子本身的 box-shadow（inset），在候選數與粉筆圈下方；只占格子最外 2px。這一步的候選數 4 在格子左緣，粉筆圈會貼到框的左邊，但框在下面，不會蓋掉。', css='''
@F{box-shadow:inset 0 0 0 2px var(--color-primary)}
''', endings={}),
        dict(name='手繪歪框', hold='after', how='方案 2・手繪歪框：四角圓得不一樣、略歪 1°，像在黑板上隨手框起來。畫在格子的 ::after（教學盤面沒有選取格，這層空著），格子設 isolation、框放在 z-index −1，所以在底色之上、候選數與粉筆圈之下；線寬 2.4px、只占格子最外 1–3.4px，靠左緣的粉筆圈會貼到框但不被蓋掉。', css='''
@F{isolation:isolate}
@F::after{content:"";position:absolute;inset:1px;z-index:-1;pointer-events:none;border-radius:5px 9px 6px 8px / 8px 5px 9px 6px;box-shadow:inset 0 0 0 2.4px var(--color-primary);transform:rotate(-1.2deg)}
''', endings={
            ('a', 'drawn'): '''
@Ja::before{content:none}
@Ja::after{-webkit-mask:conic-gradient(from 300deg,#000 var(--chalkboard-step-join-sweep),transparent 0);mask:conic-gradient(from 300deg,#000 var(--chalkboard-step-join-sweep),transparent 0);animation:@Kdraw 650ms ease-out both}
@keyframes @Kdraw{from{--chalkboard-step-join-sweep:0deg}to{--chalkboard-step-join-sweep:360deg}}
''',
        }),
    ],
}

# The frame endings that draw the frame themselves, so in 'drawn' they skip the wait
DRAWN_FRAME_ENDINGS = {('paper', 'one', 'b'), ('chalkboard', 'two', 'a')}

# What a candidate does once there is a frame, shown under it, per reveal
FRAME_ENDINGS = {
    ('paper', 'a', 'after'): '有框時：螢光筆劃過、淡掉後（650ms）框才出現。',
    ('paper', 'a', 'drawn'): '有框時：螢光筆劃過、淡掉後（650ms）框才出現（這個效果不畫框，兩種版本一樣）。',
    ('paper', 'b', 'after'): '有框時：大圈改成收到格子大小、跟框疊合後淡掉（不再縮到 0.6），淡完（600ms）框才出現；候選數的小圈照舊。',
    ('paper', 'b', 'drawn'): '對照・動畫畫出框：大圈收到格子大小，方案 1 的鉛筆框在大圈收進來的後半段（300–600ms）由左到右描出，交棒給框；方案 2 的螢光筆邊照 owner 版，淡完才出現。',
    ('chalkboard', 'a', 'after'): '有框時：粉筆圈畫完、淡掉後（650ms）框才出現。',
    ('chalkboard', 'a', 'drawn'): '對照・動畫畫出框：配手繪歪框時，粉筆不畫圈，直接照筆順描出這個框，畫完不淡掉；配直框照 owner 版，圈淡掉後框才出現。',
    ('chalkboard', 'b', 'after'): '有框時：粉塵落完（550ms）框才出現。',
    ('chalkboard', 'b', 'drawn'): '有框時：粉塵落完（550ms）框才出現（這個效果不畫框，兩種版本一樣）。',
}

SHADOW_HOLD = ('{selector}{{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,box-shadow;'
               'transition-duration:300ms,300ms,300ms,300ms,300ms,300ms,300ms,0s;transition-delay:0s,0s,0s,0s,0s,0s,0s,{ms}ms;'
               'transition-timing-function:cubic-bezier(.4,0,.2,1)}}')


def hold_css(selector, kind, ms, style_id):
    """The frame of a joining cell held back for the effect's ms."""
    if kind == 'shadow':
        return SHADOW_HOLD.format(selector=selector, ms=ms)
    if kind == 'after':
        return f'{selector}::after{{animation:{style_id}-step-join-hold {ms}ms linear}}'
    if kind == 'cursor':
        return f'{selector}::before{{animation:{style_id}-step-join-hold {ms}ms linear,pixel-blink 1000ms steps(2,jump-none) {ms}ms infinite}}'
    return ''


def check_durations(css, where):
    durations = [int(value) for value in re.findall(r'animation:@?[\w-]* ?(\d+)ms', css)]
    assert all(duration <= BEAT_MS for duration in durations), (where, durations)


def candidate_css():
    rules = [GLOBAL_EFFECT_CSS]
    for style in STYLES:
        style_id = style['id']
        rules.append(f'@keyframes {style_id}-step-join-hold{{from,to{{opacity:0}}}}')
        for key, candidate in zip(CANDIDATE_KEYS, style['candidates']):
            for reveal in REVEALS:
                version = candidate.get('drawn') if reveal == 'drawn' and 'drawn' in candidate else candidate
                assert version['ms'] <= BEAT_MS, (style_id, version['name'])
                check_durations(version['css'], (style_id, key, reveal))
                root = f'.lsh-root[data-style="{style_id}"][data-candidate="{key}"][data-reveal="{reveal}"]'
                joining = f'{root} [data-skin~="board"] [data-step-joining="1"]'
                rules.append(version['css'].replace('@J', joining).replace('@K', f'{style_id}-step-join-{key}-{reveal}-').strip())
                # The style's own frame waits for the effect, unless this version is the one that draws it
                if style['hold'] and not (reveal == 'drawn' and 'drawn' in candidate):
                    rules.append(hold_css(joining, style['hold'], version['ms'], style_id))
                # A frame of paper's or chalkboard's waits too, unless this ending draws it
                for frame_key, frame in zip(FRAME_KEYS, FRAMES.get(style_id, [])):
                    framed = f'{root}[data-frame="{frame_key}"] [data-skin~="board"] [data-step-joining="1"]'
                    if frame['hold'] and not (reveal == 'drawn' and (style_id, frame_key, key) in DRAWN_FRAME_ENDINGS):
                        rules.append(hold_css(framed, frame['hold'], version['ms'], style_id))
    for style_id, frames in FRAMES.items():
        for frame_key, frame in zip(FRAME_KEYS, frames):
            framed = f'.lsh-root[data-style="{style_id}"][data-frame="{frame_key}"]'
            rules.append(frame['css'].replace('@F', f'{framed} [data-skin~="board"] [data-variant="answer"]').strip())
            for (key, reveal), css in frame['endings'].items():
                check_durations(css, (style_id, frame_key, key, reveal))
                joining = f'{framed}[data-candidate="{key}"][data-reveal="{reveal}"] [data-skin~="board"] [data-step-joining="1"]'
                rules.append(css.replace(f'@J{key}', joining).replace('@K', f'{style_id}-step-join-frame-{frame_key}-{reveal}-').strip())
    return '\n'.join(rule for rule in rules if rule)


# ---------------------------------------------------------------------------------------------------------------
# The artboard

BOARD_CSS = f'''
body{{margin:0}}
.sj{{box-sizing:border-box;width:{BOARD_WIDTH}px;padding:24px;display:flex;flex-direction:column;gap:14px;background:#E8E6E1;color:#1F1E1B;font:14px/1.4 -apple-system,'PingFang TC','Noto Sans TC',system-ui,sans-serif}}
.sj *{{box-sizing:border-box}}
.sj .head{{display:flex;flex-direction:column;gap:4px}}
.sj h1{{margin:0;font-size:22px;font-weight:700}}
.sj .sub{{margin:0;font-size:13px;color:#4A463F}}
.sj .styles{{display:flex;flex-wrap:wrap;gap:6px}}
.sj .chip{{height:40px;padding:0 14px;border:0;border-radius:999px;background:#FFFFFF;color:#34322D;font:500 14px/1 -apple-system,'PingFang TC','Noto Sans TC',system-ui,sans-serif;box-shadow:0 1px 3px rgba(20,20,20,.14);cursor:pointer}}
.sj .chip.on{{background:#1F1E1B;color:#FFFFFF}}
.sj .controls{{display:flex;flex-wrap:wrap;align-items:center;gap:8px}}
.sj .seg{{display:flex;gap:2px;padding:3px;background:#FFFFFF;border-radius:999px;box-shadow:0 1px 3px rgba(20,20,20,.14)}}
.sj .seg button{{height:38px;min-width:58px;padding:0 14px;border:0;border-radius:999px;background:transparent;color:#34322D;font:500 14px/1 -apple-system,'PingFang TC','Noto Sans TC',system-ui,sans-serif;cursor:pointer}}
.sj .seg button.on{{background:#1F1E1B;color:#FFFFFF}}
.sj .tool{{display:flex;align-items:center;gap:8px;height:44px;padding:0 16px;border:0;border-radius:999px;background:#FFFFFF;color:#34322D;font:500 14px/1 -apple-system,'PingFang TC','Noto Sans TC',system-ui,sans-serif;box-shadow:0 1px 3px rgba(20,20,20,.14);cursor:pointer}}
.sj .tool svg{{width:18px;height:18px}}
.sj .knob{{position:relative;display:block;width:32px;height:20px;border-radius:10px;background:#D6D3CC;transition:background-color .2s}}
.sj .knob::after{{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#FFFFFF;box-shadow:0 1px 2px rgba(0,0,0,.2);transition:transform .2s}}
.sj .tool.on .knob{{background:#1F1E1B}}
.sj .tool.on .knob::after{{transform:translateX(12px)}}
.sj .beats{{display:flex;align-items:center;gap:6px;margin-left:auto;font-size:13px;color:#4A463F}}
.sj .beat{{display:flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;background:#F4F2EE}}
.sj .beat i{{display:block;width:8px;height:8px;border-radius:50%;background:#C9C5BC}}
.sj .beat.on{{background:#1F1E1B;color:#FFFFFF}}
.sj .beat.on i{{background:#7FD3A7}}
.sj .text{{margin:0;padding:10px 14px;border-radius:12px;background:#FFFFFF;font-size:15px;color:#1F1E1B}}
.sj .cands{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}}
.sj .cand{{display:flex;flex-direction:column;gap:8px;min-width:0}}
.sj .cname{{display:flex;align-items:baseline;gap:8px;margin:0;font-size:17px;font-weight:700}}
.sj .cname span{{font-size:13px;font-weight:500;color:#4A463F}}
.sj .cut{{position:relative;width:{PHONE_WIDTH}px;height:{PANEL_HEIGHT}px;overflow:hidden;border-radius:24px;box-shadow:0 0 0 5px #161618,0 18px 40px -16px rgba(0,0,0,.45)}}
.sj .how{{margin:0;font-size:13px;color:#34322D}}
.sj .note{{margin:0;font-size:12.5px;color:#4A463F}}
.sj .frames{{display:flex;flex-direction:column;gap:6px;padding:12px 14px;border-radius:12px;background:#F4F2EE}}
.sj .frames .seg{{align-self:flex-start}}
.sj .framehow{{margin:0;font-size:13px;color:#1F1E1B}}
.sj .framenote{{margin:0;font-size:12.5px;font-weight:600;color:#8A3B12}}
.sj .how.framed{{padding-left:8px;border-left:2px solid #C9C5BC}}
.lsh-root{{--lsh-vw:{PHONE_WIDTH / 100}px;--lsh-vh:{PHONE_HEIGHT / 100}px;--lsh-dvh:{PHONE_HEIGHT / 100}px;--lsh-svh:{PHONE_HEIGHT / 100}px;--lsh-lvh:{PHONE_HEIGHT / 100}px;--lsh-vmax:{PHONE_HEIGHT / 100}px;--lsh-vmin:{PHONE_WIDTH / 100}px;position:absolute;inset:0;width:{PHONE_WIDTH}px;height:{PHONE_HEIGHT}px;overflow:hidden}}
.lsh-body{{position:relative;width:100%;height:100%;overflow:hidden;contain:paint}}
.lsh-root .lsh-spacer{{flex:none;height:48px}}
'''

STYLE_ATTRIBUTES = ['data-paper-fonts', 'data-pixel-fonts', 'data-cyber-fonts', 'data-ink-fonts', 'data-chalkboard-fonts',
                    'data-blueprint-fonts', 'data-aurora-fonts']

CASE_ONE = '如果第 1 列的 4 在第 3 欄，第 7 列的 4 就只能在第 7 欄。'

FRAME_TIMING_NOTE = ('框等動畫跑完才出現（owner 2026-11-13）：亮起效果播放時，亮起格的框——極簡與實體方塊的主題色框、賽博龐克的黃框、極光的光框、8-bit 的游標角、水墨的圓相、藍圖的實線框、'
                     '紙本與黑板方案的框——都先不顯示，效果結束才出現。底色不延後：在亮起那一刻就開始換（App 現有的 300ms 顏色漸變），效果播放時就看得出是哪一格。'
                     '候選數的小圈或圓點在基本標示時就有，不延後。做法：框在格子本身 box-shadow 的風格，用延遲的 transition（box-shadow 延後效果的長度、0s 切換）；'
                     '框在偽元素的風格，用一段與效果等長、全程 opacity 0 的動畫。')
FRAME_SCOPE_NOTE = ('延後只發生在依序亮起的格子：延後的規則掛在 data-step-joining 上，只有課程依序亮起的那一拍會設；提示模式、解題演示、遊戲回顧的 answer 格不帶這個屬性，框照舊立刻出現。')

REVEAL_NOTES = {
    'pixel': '原本的 A「游標跳入」是動畫在畫游標（框），所以 owner 版的 A 改成「點陣掃入」，掃完游標才出現；切到對照可以看原本的游標跳入。',
    'ink': '原本的 A「圓相落筆」是動畫在畫圓相（框），所以 owner 版的 A 改成「淡墨刷過」，刷完圓相才出現；切到對照可以看原本的圓相落筆。',
    'blueprint': '原本的 B「三步吸附」是動畫在畫實線框，所以 owner 版的 B 改成「尺寸線展開」，量完框才出現；切到對照可以看原本的三步吸附。',
    'paper': '大圈收小配方案 1：owner 版是大圈收進格子、淡完之後鉛筆框才出現；對照是鉛筆框在大圈收進來的後半段描出。只有這個組合兩版不同。',
    'chalkboard': '粉筆圈點配手繪歪框：owner 版是圈畫完、淡掉之後框才出現；對照是粉筆直接照筆順描出這個框。只有這個組合兩版不同。',
}


def panel(board, screen_class):
    gates = ' '.join(f'{name}="ready"' for name in STYLE_ATTRIBUTES)
    return ('<div class="{{rootCls}}" lang="zh-Hant" data-style="{{styleId}}" data-color-theme="{{theme}}" ' + gates + ' data-candidate="{{cand.key}}" data-frame="{{frame}}" data-reveal="{{reveal}}">'
            '<div class="lsh-body"><div class="app-safe-area max-w-screen-sm h-dvh mx-auto">'
            '<div class="h-full overflow-y-auto overscroll-y-contain" data-skin="page-ruled page-scroller"><div class="h-full overflow-y-auto">'
            f'<div class="{screen_class}" data-skin="page"><div class="lsh-spacer"></div>{board}</div>'
            '</div></div></div></div></div>')


SCRIPT = '''
const STYLES = __STYLES__;
const BEAT_MS = __BEAT__;
const PATTERN = '__PATTERN__';
const ANSWER = '__ANSWER__';
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { style: 0, modes: {}, frames: {}, reveal: 'after', motion: true, beat: 0 };
    this.timers = [];
  }
  componentDidMount() { this.play(); }
  componentWillUnmount() { this.stop(); }
  stop() { this.timers.forEach((timer) => clearTimeout(timer)); this.timers = []; }
  play(change) {
    this.stop();
    this.setState(Object.assign({ beat: 0 }, change || {}));
    this.timers = [1, 2].map((beat) => setTimeout(() => this.setState({ beat: beat }), BEAT_MS * beat));
  }
  cellState(beat, joinsAt) {
    const lit = beat >= joinsAt;
    return { background: lit ? ANSWER : PATTERN, variant: lit ? 'answer' : 'pattern', joining: this.state.motion && beat === joinsAt ? '1' : '0' };
  }
  renderVals() {
    const state = this.state;
    const style = STYLES[state.style];
    const modeIndex = state.modes[style.id] || 0;
    const mode = style.modes[modeIndex];
    const beat = state.beat;
    const frames = style.frames || [];
    const frameIndex = frames.length ? (state.frames[style.id] === undefined ? 1 : state.frames[style.id]) : 0;
    const frameKey = ['none', 'one', 'two'][frameIndex];
    const reveal = state.reveal;
    const cands = style.candidates.map((candidate) => {
      const version = reveal === 'drawn' && candidate.drawn ? candidate.drawn : candidate;
      const ending = frameIndex > 0 ? (candidate.withFrame[reveal] || '') : '';
      return {
      key: candidate.key, name: version.name, duration: version.ms + 'ms', how: version.how,
      frameHow: ending, hasFrameHow: ending !== '',
      c02: this.cellState(beat, 1), c66: this.cellState(beat, 2),
      hasTarget: beat >= 1, noTarget: beat < 1
      };
    });
    return {
      styleId: style.id,
      theme: style.theme,
      rootCls: 'lsh-root' + (mode.dark ? ' dark' : ''),
      frame: frameKey,
      reveal: reveal,
      hasReveal: style.drawnCase,
      reveals: [['after', '動畫結束才出現框（owner 要的）'], ['drawn', '動畫本身畫出框（對照）']].map((item) => ({ label: item[1], cls: item[0] === reveal ? 'on' : '', pressed: item[0] === reveal, pick: () => this.play({ reveal: item[0] }) })),
      revealHow: style.revealHow,
      hasFrames: frames.length > 0,
      frameOptions: frames.map((item, index) => ({ label: item.name, cls: index === frameIndex ? 'on' : '', pressed: index === frameIndex, pick: () => this.play({ frames: Object.assign({}, state.frames, { [style.id]: index }) }) })),
      frameHow: frames.length ? frames[frameIndex].how : '',
      sharedNote: '__SHARED__',
      isBlueprint: style.id === 'blueprint',
      notBlueprint: style.id !== 'blueprint',
      cands: cands,
      styles: STYLES.map((item, index) => ({ label: item.label, cls: 'chip' + (index === state.style ? ' on' : ''), pressed: index === state.style, pick: () => this.play({ style: index }) })),
      hasModes: style.modes.length > 1,
      modes: style.modes.map((item, index) => ({ label: item.label, cls: index === modeIndex ? 'on' : '', pressed: index === modeIndex, pick: () => this.play({ modes: Object.assign({}, state.modes, { [style.id]: index }) }) })),
      motionCls: 'tool' + (state.motion ? ' on' : ''),
      motionPressed: state.motion,
      motionLabel: state.motion ? '動態效果 開' : '動態效果 關',
      toggleMotion: () => this.play({ motion: !state.motion }),
      replay: () => this.play(),
      beats: ['基本標示', '第 1 列第 3 欄', '第 7 列第 7 欄'].map((label, index) => ({ label: label, cls: 'beat' + (index <= beat ? ' on' : '') }))
    };
  }
}
'''

REPLAY_ICON = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
               '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>')


def build():
    assets = json.load(open(os.path.join(DATA, 'assets.json')))
    roots = json.load(open(os.path.join(DATA, 'roots.json')))
    app_css = rewrite_css(open(APP_CSS).read(), assets)
    default_board = template_board(open(os.path.join(DATA, 'board-default.html')).read())
    blueprint_board = template_board(open(os.path.join(DATA, 'board-blueprint.html')).read())
    screen_class = roots['screenClass']

    candidates = ('<div class="cands"><sc-for list="{{cands}}" as="cand" hint-placeholder-count="2"><div class="cand">'
                  '<p class="cname">{{cand.name}}<span>{{cand.duration}}</span></p>'
                  '<div class="cut">'
                  f'<sc-if value="{{{{notBlueprint}}}}" hint-placeholder-val="{{{{true}}}}">{panel(default_board, screen_class)}</sc-if>'
                  f'<sc-if value="{{{{isBlueprint}}}}" hint-placeholder-val="{{{{false}}}}">{panel(blueprint_board, screen_class)}</sc-if>'
                  '</div>'
                  '<p class="how">{{cand.how}}</p>'
                  '<sc-if value="{{cand.hasFrameHow}}" hint-placeholder-val="{{false}}"><p class="how framed">{{cand.frameHow}}</p></sc-if>'
                  '</div></sc-for></div>')
    body = ('<div class="sj">'
            '<div class="head"><h1>依序亮起・X-Wing 情況一</h1>'
            f'<p class="sub">進到這一步先顯示基本標示（四角與連線），之後每 {BEAT_MS}ms 照文字順序亮起一格；效果只動畫格子本身與它的偽元素，都不超過 {BEAT_MS}ms，最後停在跟現在一樣的完整畫面。盤面與樣式取自 App 本身。</p></div>'
            '<div class="styles" role="group" aria-label="風格"><sc-for list="{{styles}}" as="item" hint-placeholder-count="9">'
            '<button type="button" class="{{item.cls}}" aria-pressed="{{item.pressed}}" onClick="{{item.pick}}">{{item.label}}</button></sc-for></div>'
            '<div class="controls">'
            '<sc-if value="{{hasModes}}" hint-placeholder-val="{{true}}"><div class="seg" role="group" aria-label="深淺色"><sc-for list="{{modes}}" as="mode" hint-placeholder-count="2">'
            '<button type="button" class="{{mode.cls}}" aria-pressed="{{mode.pressed}}" onClick="{{mode.pick}}">{{mode.label}}</button></sc-for></div></sc-if>'
            '<button type="button" class="{{motionCls}}" aria-pressed="{{motionPressed}}" onClick="{{toggleMotion}}"><span class="knob" aria-hidden="true"></span><span>{{motionLabel}}</span></button>'
            f'<button type="button" class="tool" onClick="{{{{replay}}}}">{REPLAY_ICON}<span>重播</span></button>'
            '<div class="beats" aria-label="播到第幾拍"><sc-for list="{{beats}}" as="beat" hint-placeholder-count="3"><span class="{{beat.cls}}"><i></i>{{beat.label}}</span></sc-for></div>'
            '</div>'
            '<sc-if value="{{hasFrames}}" hint-placeholder-val="{{false}}"><div class="frames"><div class="seg" role="group" aria-label="亮起格的框"><sc-for list="{{frameOptions}}" as="option" hint-placeholder-count="3">'
            '<button type="button" class="{{option.cls}}" aria-pressed="{{option.pressed}}" onClick="{{option.pick}}">{{option.label}}</button></sc-for></div>'
            '<p class="framehow">{{frameHow}}</p><p class="framenote">{{sharedNote}}</p></div></sc-if>'
            '<sc-if value="{{hasReveal}}" hint-placeholder-val="{{false}}"><div class="frames"><div class="seg" role="group" aria-label="框的出現"><sc-for list="{{reveals}}" as="option" hint-placeholder-count="2">'
            '<button type="button" class="{{option.cls}}" aria-pressed="{{option.pressed}}" onClick="{{option.pick}}">{{option.label}}</button></sc-for></div>'
            '<p class="framehow">{{revealHow}}</p></div></sc-if>'
            f'<p class="text">{CASE_ONE}</p>'
            + candidates +
            f'<p class="note">{FRAME_TIMING_NOTE}</p>'
            f'<p class="note">{FRAME_SCOPE_NOTE}</p>'
            '<p class="note">動態效果關閉時，順序與間隔不變，格子直接換成那一拍的樣子（框也立刻出現）；格子底色仍有 App 現有的 300ms 顏色漸變（減少動態時顏色漸變照舊保留）。</p>'
            '</div>')

    styles_data = []
    for style in STYLES:
        root = roots['roots'][style['id']]
        styles_data.append(dict(id=style['id'], label=style['label'], theme=root['data-color-theme'],
                                modes=[dict(label=label, dark=dark) for label, dark in style['modes']],
                                frames=[dict(name=frame['name'], how=frame['how']) for frame in FRAMES.get(style['id'], [])],
                                drawnCase=style['id'] in REVEAL_NOTES, revealHow=REVEAL_NOTES.get(style['id'], ''),
                                candidates=[dict(key=key, name=candidate['name'], ms=candidate['ms'], how=candidate['how'],
                                                 drawn=({name: candidate['drawn'][name] for name in ('name', 'ms', 'how')} if 'drawn' in candidate else None),
                                                 withFrame={reveal: FRAME_ENDINGS.get((style['id'], key, reveal), '') for reveal in REVEALS})
                                            for key, candidate in zip(CANDIDATE_KEYS, style['candidates'])]))
    script = (SCRIPT.replace('__STYLES__', json.dumps(styles_data, ensure_ascii=False)).replace('__BEAT__', str(BEAT_MS))
              .replace('__SHARED__', SHARED_NOTE).replace('__PATTERN__', PATTERN_BACKGROUND).replace('__ANSWER__', ANSWER_BACKGROUND))

    height = 1400
    html = ('<!doctype html>\n<html lang="zh-Hant">\n<head>\n<meta charset="utf-8">\n<title>依序亮起・候選效果</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n<style>\n'
            + app_css + '\n' + BOARD_CSS + '\n' + candidate_css() + '\n</style>\n</helmet>\n' + body + '\n</x-dc>\n'
            + '<script type="text/x-dc" data-dc-script data-props=\'{"$preview":{"width":' + str(BOARD_WIDTH) + ',"height":' + str(height) + '}}\'>\n'
            + script + '\n</script>\n</body>\n</html>\n')
    open(os.path.join(PROJECT, 'StepJoin.dc.html'), 'w').write(html)
    print('StepJoin.dc.html', len(html))


build()
