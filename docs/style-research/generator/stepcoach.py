# Live boards for the lesson steps that light up in beats: where the words of each beat go, so the player's eyes stay
# with the cell the words are about. Four ways side by side on the running app's own lesson screen (header, board and
# panel captured from the dev build into stepcoach/, see stepcoach_capture.py), styled by the app's built stylesheet:
#   A  a bubble beside the beat's cell, pointing at it
#   B  a bubble docked above or below the board, with a leader line down to the cell
#   C  the panel below keeps the words, a part per beat, the current part marked in the lit cell's colours
#   D  A and C together: the bubble says the current part at the cell, the panel builds the whole explanation
# Each beat waits for a tap (the bubble, the board, the panel's Next or its forward arrow); the back arrow goes back a beat.
# Run: python3 stepcoach.py <project dir> <the app's built index-*.css>
import json
import math
import os
import re
import sys

from appcss import phone_units, rewrite_css

HERE = os.path.dirname(os.path.abspath(__file__))
PROJECT = sys.argv[1]
APP_CSS = sys.argv[2]
DATA = os.path.join(HERE, 'stepcoach')
ASSETS = os.path.join(HERE, 'stepjoin', 'assets.json')

# The two phones: the usual one and the smallest the app supports. grid is the board's inner grid as the app lays it out
# there, above and below the room between the grid and the header, and between the grid and the panel (measured on these
# boards' screenshots), bubble the coach bubble's width.
PHONES = {
    '390': dict(key='390', width=390, height=844, grid=346.0, above=100, below=140, bubble=255, label='390 × 844'),
    '320': dict(key='320', width=320, height=568, grid=280.0, above=8, below=60, bubble=205, label='320 × 568'),
}

LANGUAGES = ['zh-Hant', 'en']
# Each style's bubble: its own card language drawn with a real border and a solid fill, so the tail (an SVG laid over the
# border, its fill hiding the border where it joins, its stroke the same line) makes one outline with the bubble. tail is
# the tail's shape: 'smooth' (width w, height h, the border's width b), 'steps' (pixel's 4px staircase) or 'double'
# (blueprint's double frame); line and fill are CSS colours, fill2 a second fill laid over the first (aurora's glass).
STYLES = [
    dict(id='minimal', label='極簡動態', modes=[('淺色', False), ('深色', True)],
         tail='smooth', b=1.5, w=16, h=9, radius='12px', corners=(12, 12, 12, 12), line='var(--color-primary)', fill='var(--color-card)',
         extra='box-shadow:0 6px 18px rgba(0,0,0,.16)'),
    dict(id='tactile', label='實體方塊', modes=[('淺色', False), ('深色', True)],
         tail='smooth', b=2, w=16, h=9, radius='12px', corners=(12, 12, 12, 12), line='color-mix(in srgb,var(--color-foreground) 26%,var(--color-card))', fill='var(--color-card)',
         extra='box-shadow:inset 0 1px 0 color-mix(in srgb,#FFFFFF 50%,transparent),0 10px 22px -6px rgba(42,39,36,.32)'),
    dict(id='paper', label='紙本筆記', modes=[('淺色', False)],
         tail='smooth', b=1.5, w=16, h=10, radius='5px 4px 6px 4px', corners=(5, 4, 6, 4), line='color-mix(in srgb,var(--color-primary) 72%,var(--color-foreground))', fill='var(--color-card)',
         extra='box-shadow:3px 4px 0 color-mix(in srgb,var(--color-foreground-secondary) 30%,transparent)'),
    dict(id='pixel', label='8-bit 電玩', modes=[('掌機', False), ('紅白機', True)],
         tail='steps', b=4, w=12, h=8, radius='0', corners=(0, 0, 0, 0), line='var(--color-foreground)', fill='var(--color-card)',
         extra='box-shadow:4px 4px 0 color-mix(in srgb,var(--color-foreground) 35%,transparent);padding:8px 10px'),
    dict(id='cyber', label='賽博龐克', modes=[('深色', True)],
         tail='smooth', b=1.5, w=16, h=9, radius='0', corners=(0, 0, 0, 0), line='var(--color-accent)', fill='var(--color-card)',
         extra='box-shadow:0 0 3px color-mix(in srgb,var(--color-accent) 55%,transparent)'),
    dict(id='ink', label='水墨和紙', modes=[('淺色', False)],
         tail='smooth', b=1, w=16, h=9, radius='3px', corners=(3, 3, 3, 3), line='var(--color-border)', fill='var(--color-card)',
         extra='box-shadow:0 14px 28px -14px rgba(30,27,22,.42)'),
    dict(id='chalkboard', label='黑板粉筆', modes=[('黑板', True), ('白板', False)],
         tail='smooth', b=2, w=16, h=10, radius='var(--chalkboard-wob)', corners=(9, 14, 10, 16), line='var(--color-border)', fill='var(--color-background)',
         extra='box-shadow:0 10px 24px -14px color-mix(in srgb,var(--color-shadow) 60%,transparent)'),
    dict(id='blueprint', label='藍圖工程', modes=[('藍曬圖', True), ('製圖紙', False)],
         tail='double', b=1, w=18, h=10, radius='0', corners=(6, 6, 6, 6), line='var(--color-border)', inner='var(--color-foreground)', fill='var(--color-background)',
         extra='box-shadow:inset 0 0 0 3.25px var(--color-background),inset 0 0 0 4.75px var(--color-foreground),0 18px 30px -18px color-mix(in srgb,var(--color-shadow) 45%,transparent);padding:11px 14px'),
    dict(id='aurora', label='極光玻璃', modes=[('夜空', True), ('晨光', False)],
         tail='smooth', b=1.5, w=16, h=9, radius='16px', corners=(16, 16, 16, 16), line='color-mix(in srgb,var(--color-primary) 55%,var(--color-background))',
         fill='var(--color-background)', fill2='var(--aurora-glass-dialog-fill)',
         extra='box-shadow:0 8px 28px color-mix(in srgb,var(--color-primary) 30%,transparent)'),
]


def tail_svg(style):
    """The tail pointing up, with its bottom edge on the bubble's padding edge: its fill hides the border where it joins,
    its stroke continues the border up to the tip and back. Pointing down, CSS flips it."""
    b, w, h = style['b'], style['w'], style['h']
    fills = [style['fill']] + ([style['fill2']] if style.get('fill2') else [])
    def filled(points):
        return ''.join(f'<path d="{points}" style="fill:{fill}"></path>' for fill in fills)
    if style['tail'] == 'steps':
        unit = b
        # Three 4px columns, two steps above the border: the border opens one pixel wide under the tip
        ink = [(1, 0), (0, 1), (2, 1), (0, 2), (2, 2)]
        paper = [(1, 1), (1, 2)]
        rects = ''.join(f'<rect x="{x * unit}" y="{y * unit}" width="{unit}" height="{unit}" style="fill:{fills[0]}"></rect>' for x, y in paper)
        rects += ''.join(f'<rect x="{x * unit}" y="{y * unit}" width="{unit}" height="{unit}" style="fill:{style["line"]}"></rect>' for x, y in ink)
        height = 3 * unit
        return (f'<svg class="tail tail-{style["id"]}" width="{3 * unit}" height="{height}" viewBox="0 0 {3 * unit} {height}" shape-rendering="crispEdges" aria-hidden="true">{rects}</svg>'), 2 * unit + b, 3 * unit / 2
    center = h + b / 2
    if style['tail'] == 'double':
        inner_center = h + b + 4.0
        run = w / 2 - b / 2
        cosine = run / math.hypot(run, h)
        apex_inner = b / 2 + (inner_center - center) / cosine
        reach = (inner_center - apex_inner) * run / h
        height = h + b + 6
        fill = (f'M{b / 2},{h + b + 0.7} L{b / 2},{center} L{w / 2},{b / 2} L{w - b / 2},{center} L{w - b / 2},{h + b + 0.7} '
                f'L{w / 2 + reach:.2f},{inner_center + 0.9:.2f} L{w / 2 - reach:.2f},{inner_center + 0.9:.2f} Z')
        lines = (f'<path d="M{b / 2},{center} L{w / 2},{b / 2} L{w - b / 2},{center}" style="fill:none;stroke:{style["line"]};stroke-width:{b};stroke-linejoin:round;stroke-linecap:round"></path>'
                 f'<path d="M{w / 2 - reach:.2f},{inner_center} L{w / 2},{apex_inner:.2f} L{w / 2 + reach:.2f},{inner_center}" style="fill:none;stroke:{style["inner"]};stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round"></path>')
        return (f'<svg class="tail tail-{style["id"]}" width="{w}" height="{height}" viewBox="0 0 {w} {height}" aria-hidden="true">{filled(fill)}{lines}</svg>'), h + b, w / 2
    height = h + b + 1
    fill = f'M{b / 2},{h + b + 1} L{b / 2},{center} L{w / 2},{b / 2} L{w - b / 2},{center} L{w - b / 2},{h + b + 1} Z'
    line = (f'<path d="M{b / 2},{center} L{w / 2},{b / 2} L{w - b / 2},{center}" style="fill:none;stroke:{style["line"]};stroke-width:{b};'
            'stroke-linejoin:round;stroke-linecap:round"></path>')
    return (f'<svg class="tail tail-{style["id"]}" width="{w}" height="{height}" viewBox="0 0 {w} {height}" aria-hidden="true">{filled(fill)}{line}</svg>'), h + b, w / 2


def style_bubble_css(style):
    _, rise, half = tail_svg(style)
    background = style['fill'] if not style.get('fill2') else f'linear-gradient({style["fill2"]},{style["fill2"]}),{style["fill"]}'
    return (f'.lsh-root[data-style="{style["id"]}"] .coach{{--coach-b:{style["b"]}px;--tail-rise:{rise}px;--tail-half:{half}px;'
            f'border:{style["b"]}px solid {style["line"]};border-radius:{style["radius"]};background:{background};{style["extra"]}}}'
            f'.lsh-root[data-style="{style["id"]}"] .coach-tail > .tail-{style["id"]}{{display:block}}')

# Dev build hashes of the panel's scoped styles, and the built stylesheet's; blueprint's board frame likewise
SCOPED_HASHES = {'9917baf3': '3f09d0a1', '22efd987': '541303e0', '11d205d8': 'e39521f4'}
BLUEPRINT_HASH_CAPTURED = 'cd504cc3'
BLUEPRINT_HASH_BUILT = '2e51fced'

# Each step's beats, with the cell each one lights (row, column, from 0) and its words. Every part reads on its own:
# a player who only sees the bubble at that cell still gets a whole sentence.
STEPS = [
    dict(id='xWing', label='X-Wing 情況一', counter=(3, 13), title={'zh-Hant': 'X-Wing', 'en': 'X-Wing'},
         targets=[(0, 2), (6, 6)],
         parts={
             'zh-Hant': ['假設第 1 列的 4 在第 3 欄。', '那第 7 列的 4 就只能在第 7 欄。'],
             'en': ["Say row 1's 4 is in column 3.", "Then row 7's 4 can only be in column 7."],
         },
         was={'zh-Hant': '如果第 1 列的 4 在第 3 欄，第 7 列的 4 就只能在第 7 欄。',
              'en': "If row 1's 4 is in column 3, row 7's 4 can only be in column 7."}),
    dict(id='xyChain', label='XY 鏈 六格', counter=(1, 11), title={'zh-Hant': 'XY 鏈', 'en': 'XY-Chain'},
         targets=[(1, 4), (1, 6), (2, 8), (4, 8), (6, 8), (6, 0)],
         parts={
             'zh-Hant': [
                 'XY 鏈走的是只有兩個候選數的格子，從第 2 列第 5 欄開始：6 或 9。',
                 '第 2 列第 7 欄跟上一格同一列，共用 6。',
                 '第 3 列第 9 欄跟上一格同一宮，共用 9。',
                 '第 5 列第 9 欄跟上一格同一欄，共用 6。',
                 '第 7 列第 9 欄也在這一欄，跟上一格共用 5。',
                 '最後是第 7 列第 1 欄，跟上一格同一列，共用 2。六格首尾相連。',
             ],
             'en': [
                 'An XY-Chain runs through cells with two candidates. It starts at row 2, column 5: 6 or 9.',
                 'Row 2, column 7 shares a row and the 6 with the last cell.',
                 'Row 3, column 9 shares a box and the 9 with the last cell.',
                 'Row 5, column 9 shares a column and the 6 with the last cell.',
                 'Row 7, column 9 shares that column too, and the 5.',
                 'Last, row 7, column 1 shares a row and the 2. Six cells, end to end.',
             ],
         },
         was={'zh-Hant': 'XY 鏈走的是只有兩個候選數的格子。這六格首尾相連，相鄰兩格同列、同欄或同宮，又共用一個數字。',
              'en': 'An XY-Chain runs through two-candidate cells. Each of these six shares a line or box, and a digit, with the next.'}),
    dict(id='hiddenSubset', label='隱性三數組 刪去', counter=(3, 13), title={'zh-Hant': '隱性三數組與四數組', 'en': 'Hidden Triple and Quad'},
         targets=[(7, 7), (7, 8)],
         parts={
             'zh-Hant': ['這三格只能放 5、7、8，所以第 8 列第 8 欄刪去 1。', '第 8 列第 9 欄的 1 也刪去。'],
             'en': ['These three cells must take 5, 7 and 8, so row 8, column 8 loses its 1.', 'Row 8, column 9 loses its 1 too.'],
         },
         was={'zh-Hant': '這三格放不下別的數字，所以第 8 列第 8 欄和第 8 列第 9 欄都刪去 1。',
              'en': 'These cells have no room for anything else, so row 8, column 8 and row 8, column 9 both lose their 1.'}),
]

WAYS = [
    dict(id='a', label='A 對話框指著格子', short='A'),
    dict(id='b', label='B 對話框在盤面上下', short='B'),
    dict(id='c', label='C 說明欄分段標色', short='C'),
    dict(id='d', label='D 對話框＋說明欄', short='D'),
]

HINTS = {
    'zh-Hant': dict(more='點對話框或盤面，看下一句', last='按「下一步」到下一步', board='點盤面看下一句', bubble='講過的句子會留在這裡'),
    'en': dict(more='Tap the bubble or the board for the next part', last='Tap Next for the next step', board='Tap the board for the next part', bubble='What has been said stays here'),
}

# ---------------------------------------------------------------------------------------------------------------
# The board, a beat at a time


def opening_tag(html):
    end = html.index('>') + 1
    return html[:end], html[end:html.rindex('</div>')]


def tag_attributes(tag):
    return dict(re.findall(r'\s([\w:-]+)="([^"]*)"', tag))


def template_board(step, framed=False):
    """One board for the step: each cell that changes keeps one element whose attributes follow the beat, so the app's
    transitions and the light-up hook behave as they do in the app; what changes inside it is swapped. framed is
    blueprint's board, in its frame, whose marks (axis labels, the target's callout) follow the beat too."""
    data = json.load(open(os.path.join(DATA, f'board-{"blueprint-" if framed else ""}{step["id"]}.json')))
    hashes = [(f'data-v-{BLUEPRINT_HASH_CAPTURED}', f'data-v-{BLUEPRINT_HASH_BUILT}')]
    shell, slots = data['shell'], data['slots']
    for captured, built in hashes:
        shell = shell.replace(captured, built)
        for slot in slots.values():
            slot['states'] = [state.replace(captured, built) for state in slot['states']]
    flags = {}
    for key, slot in slots.items():
        states = slot['states']
        holder = f'{"bdb" if framed else "bd"}.{step["id"]}.{key}'
        if key == 'gridLinks':
            shell = shell.replace('@@gridLinks@@', f'{{{{{holder}}}}}' if len(states) > 1 else states[0])
            flags[key] = dict(kind='text', states=states, beatState=slot['beatState'])
            continue
        if len(states) == 1:
            shell = shell.replace(f'@@{key}@@', states[0])
            continue
        if key in ('links', 'frame'):
            blocks = ''.join(f'<sc-if value="{{{{{holder}.s{index}}}}}" hint-placeholder-val="{{{{false}}}}">{state}</sc-if>' for index, state in enumerate(states))
            shell = shell.replace(f'@@{key}@@', blocks)
            flags[key] = dict(kind='swap', count=len(states), beatState=slot['beatState'])
            continue
        tags, inners = zip(*(opening_tag(state) for state in states))
        attributes = [tag_attributes(tag) for tag in tags]
        names = sorted({name for attribute in attributes for name in attribute})
        varying = [name for name in names if len({attribute.get(name) for attribute in attributes}) > 1]
        fixed = ''.join(f' {name}="{attributes[-1][name]}"' for name in names if name not in varying and name in attributes[-1])
        holes = ''.join(f' {name}="{{{{{holder}.a{index}}}}}"' for index, name in enumerate(varying))
        tag = f'<div{fixed}{holes} data-step-joining="{{{{{holder}.joining}}}}">'
        distinct = []
        for inner in inners:
            if inner not in distinct:
                distinct.append(inner)
        if len(distinct) == 1:
            body = distinct[0]
        else:
            body = ''.join(f'<sc-if value="{{{{{holder}.i{index}}}}}" hint-placeholder-val="{{{{false}}}}">{inner}</sc-if>' for index, inner in enumerate(distinct))
        shell = shell.replace(f'@@{key}@@', tag + body + '</div>')
        flags[key] = dict(kind='cell', values=[[attribute.get(name) for name in varying] for attribute in attributes],
                          inner=[distinct.index(inner) for inner in inners], inners=len(distinct), beatState=slot['beatState'])
    assert '@@' not in shell.replace('@@overlay@@', ''), re.findall(r'@@\w+@@', shell)[:5]
    return shell, flags


def beat_marks(step):
    """What each beat shows, for placing the bubble clear of it: the marked cells, cells losing a candidate, and links."""
    data = json.load(open(os.path.join(DATA, f'board-{step["id"]}.json')))
    slots = data['slots']
    beats = []
    for beat in range(len(step['targets']) + 1):
        marked = {}
        for key, slot in slots.items():
            if not re.fullmatch(r'c\d\d', key):
                continue
            state = slot['states'][slot['beatState'][beat]]
            variant = re.search(r'data-variant="(\w[\w-]*)"', state).group(1)
            weight = {'pattern': 1.0, 'answer': 1.0, 'target': 1.0, 'wrong': 1.0, 'scope': 0.25}.get(variant, 0.0)
            if 'data-eliminated-note' in state:
                weight = max(weight, 2.0)
            if weight:
                marked[(int(key[1]), int(key[2]))] = weight
        links_state = slots['links']['states'][slots['links']['beatState'][beat]]
        links = [tuple(float(value) for value in match) for match in re.findall(r'x1="([\d.]+)" x2="([\d.]+)" y1="([\d.]+)" y2="([\d.]+)"', links_state)]
        beats.append(dict(marked=marked, links=links))
    return beats


# ---------------------------------------------------------------------------------------------------------------
# Where the bubble goes (A and D): beside the beat's cell, above or below it, wherever it covers the least of what the
# step marks; the cell itself is never covered.

BUBBLE_GAP = 13
# Above and below, the bubble stays within the board's outer box (blueprint's: its frame), clear of the header and the
# panel; on its own layer nothing clips it there
EDGE_VERTICAL = 0
# How far the board's outer box (blueprint's frame) reaches above and below its grid, measured with the grid boxes
OUTER_ROOM = {'blueprint': (21, 27)}
PLAIN_ROOM = (11, 11)
# The bubble may run past the grid and the board at the sides (owner, 2026-11-14), keeping this far from the screen's
# edges: the page's content keeps 20px, the board itself reaches 8px from the edge, the bubble 12px
SCREEN_MARGIN = 12
# A side tail sits a fifth of the bubble's width in from its end, or as far in as the screen margin lets it
TAIL_FRACTION = 1 / 5
# The board's inner grid (its padding box: the cells) on each phone and style, from the phone's top left, measured in a
# browser on these boards; blueprint's frame makes its grid smaller and further in
GRID_BOXES = json.load(open(os.path.join(DATA, 'grid-boxes.json')))
# Where the bubble's layer sits: the stage round the board, from the phone's top left, measured the same way
STAGE_BOXES = json.load(open(os.path.join(DATA, 'stage-boxes.json'))) if os.path.exists(os.path.join(DATA, 'stage-boxes.json')) else {}


def text_lines(text, language, bubble):
    room = bubble - 28 - 34
    width = sum(15.0 if ord(character) > 0x2e80 else (7.3 if language == 'en' else 8.2) for character in text)
    return max(1, math.ceil(width / room))


def bubble_geometry(phone):
    """The bubble's width (fixed per phone, which its measured heights assume) and the cells' size in the common grid."""
    return dict(size=GRID_BOXES[phone['key']]['minimal']['width'] / 9, width=phone['bubble'])


def style_place(phone, align, column, style):
    """Where a style's bubble sits for a cell's column, from its grid's left, and its tail base from the bubble's left.
    Left alignment (columns 1–3) puts the tail a fifth of the width in from the bubble's left end, so the bubble lies to
    the right; right alignment mirrors it; centre puts it in the middle. Near the screen's edge the bubble stops
    SCREEN_MARGIN short of it and the tail comes as far in as that allows. The tip always stands over the cell's middle."""
    box = GRID_BOXES[phone['key']][style['id']]
    size, width = box['width'] / 9, phone['bubble']
    centre = (column + 0.5) * size
    on_screen = box['left'] + centre
    if align == 'center':
        base = width / 2
    elif align == 'left':
        base = min(TAIL_FRACTION * width, on_screen - SCREEN_MARGIN)
    else:
        base = width - min(TAIL_FRACTION * width, phone['width'] - SCREEN_MARGIN - on_screen)
    left = centre - base
    screen_left = box['left'] + left
    assert screen_left >= SCREEN_MARGIN - 0.01 and screen_left + width <= phone['width'] - SCREEN_MARGIN + 0.01, (style['id'], column, screen_left)
    return dict(left=left, base=base, end=min(base, width - base), size=size, screen_left=screen_left)


def tail_clearance(phone, align, column, side, style):
    """How far a side tail's edge stands clear of the curve of the corner beside it (negative: it starts on the curve).
    corners are the horizontal radii top left, top right, bottom right, bottom left."""
    if align == 'center':
        return None
    corner = style['corners'][{('left', 'below'): 0, ('right', 'below'): 1, ('right', 'above'): 2, ('left', 'above'): 3}[(align, side)]]
    half = tail_svg(style)[2] + (style['b'] / 2 if style['tail'] != 'steps' else 0)
    return style_place(phone, align, column, style)['end'] - half - corner


def coach_notes(phone):
    """The side notes on where the bubble goes on this phone, with the numbers it was laid out by."""
    width = phone['bubble']
    plain, framed = STYLES[0], next(style for style in STYLES if style['id'] == 'blueprint')
    first, framed_first, framed_last = (style_place(phone, 'left', 0, plain), style_place(phone, 'left', 0, framed),
                                        style_place(phone, 'right', 8, framed))
    box = GRID_BOXES[phone['key']]['minimal']
    past_grid = box['left'] - first['screen_left']
    tight = []
    for style in STYLES:
        cases = []
        for align, column in (('left', 0), ('right', 8)):
            for side, word in (('below', '朝上'), ('above', '朝下')):
                clear = tail_clearance(phone, align, column, side, style)
                if clear < 0:
                    cases.append(f'第 {column + 1} 欄箭頭{word}時壓進 {-clear:.1f}px')
        if cases:
            tight.append(f'{style["label"]}（' + '、'.join(cases) + '）')
    notes = [
        f'對話框有 6 種位置：水平依格子在第 1–3、4–6、7–9 欄分靠左、置中、靠右，垂直放格子上方或下方（看哪邊蓋到的標示少，且上下不超出盤面外框，藍圖不超出它的圖框）。'
        f'對話框寬 {width}px，尖端一律對準格子中心。',
        f'箭頭：置中時在正中間；靠左、靠右時在離對話框那一端 1/5 寬的地方（{TAIL_FRACTION * width:.0f}px），9 種風格同一套比例，圓角都是 App 卡片原本的。'
        f'第 1、9 欄的格子太靠螢幕邊，對話框往盤面外延伸，最多超出格線 {past_grid:.1f}px，離螢幕邊留 {SCREEN_MARGIN}px'
        f'（App 頁面內容留白 20px；盤面本身外伸到離螢幕 8px，所以對話框仍在盤面外框以內，只蓋到盤面的邊框和留白）；這時箭頭在離對話框端 {first["end"]:.1f}px（藍圖的圖框讓格線偏右，第 1 欄 {framed_first["end"]:.1f}px、第 9 欄 {framed_last["end"]:.1f}px）。第 2–3、7–8 欄照 1/5。',
        '賽博龐克：對話框不畫在盤面裡，而是盤面外的一層。盤面外包一個定位容器（不改版面），對話框層是它的子元素、蓋在格線正上方，所以盤面的裁切和切角完全不動，對話框和光暈也不會被裁。'
        'App 裡的接法：盤面外包 position: relative 的容器，對話框層放在盤面（含藍圖的外框）旁邊而不是格線裡面；位置用目標格的 getBoundingClientRect() 減去容器的 getBoundingClientRect() 算出格子中心，'
        '盤面尺寸改變（ResizeObserver）或換拍時重算；離螢幕邊的限制用容器相對於視窗的位置算。設計板上的格線位置是在瀏覽器量好寫進去的。',
    ]
    if tight:
        notes.append('【待 owner 決定】箭頭邊緣碰到圓角開頭的情況：' + '、'.join(tight) + '。格子中心離螢幕邊太近，箭頭再往內，對話框就會吃進螢幕留白；圓角沒有縮，外框仍連成一條。'
                     '其他做法：這兩欄的螢幕留白從 12px 減到 8px（和盤面外框齊），箭頭就能完全離開圓角。')
    return notes


# Each bubble's height in the style that makes it tallest (8-bit's wide pixel face, mostly), measured in a browser with
# the app's fonts at the bubble's width: phone|language|step|beat
BUBBLE_HEIGHTS = json.load(open(os.path.join(DATA, 'bubble-heights.json')))


def place_bubble(phone, marks, target, text, language, key):
    geometry = bubble_geometry(phone)
    size, width = geometry['size'], geometry['width']
    height = BUBBLE_HEIGHTS[key]
    row, column = target
    align = 'left' if column <= 2 else 'center' if column <= 5 else 'right'
    # The vertical choice is shared by every style, read in the common grid
    left = style_place(phone, align, column, STYLES[0])['left']
    options = []
    for side in ['below', 'above']:
        top = (row + 1) * size + BUBBLE_GAP if side == 'below' else row * size - BUBBLE_GAP - height
        rectangle = (left, top, left + width, top + height)
        score = 0.0
        for (cell_row, cell_column), weight in marks['marked'].items():
            cell = (cell_column * size, cell_row * size, (cell_column + 1) * size, (cell_row + 1) * size)
            overlap_width = max(0.0, min(rectangle[2], cell[2]) - max(rectangle[0], cell[0]))
            overlap_height = max(0.0, min(rectangle[3], cell[3]) - max(rectangle[1], cell[1]))
            score += weight * overlap_width * overlap_height / (size * size)
        for x1, x2, y1, y2 in marks['links']:
            for step in range(13):
                x = (x1 + (x2 - x1) * step / 12) * size
                y = (y1 + (y2 - y1) * step / 12) * size
                if rectangle[0] <= x <= rectangle[2] and rectangle[1] <= y <= rectangle[3]:
                    score += 0.15
        # Only a side the bubble fits on between the grid's top and bottom counts, in every style's grid (blueprint's is
        # smaller)
        overflow = 0.0
        for style in STYLES:
            box_size = GRID_BOXES[phone['key']][style['id']]['height'] / 9
            box_top = (row + 1) * box_size + BUBBLE_GAP if side == 'below' else row * box_size - BUBBLE_GAP - height
            room_above, room_below = OUTER_ROOM.get(style['id'], PLAIN_ROOM)
            overflow = max(overflow, max(0.0, EDGE_VERTICAL - room_above - box_top)
                           + max(0.0, box_top + height - (9 * box_size + room_below - EDGE_VERTICAL)))
        options.append((overflow > 0, overflow, score, side))
    fits, overflow, score, side = min(options)
    clear = {style['id']: round(tail_clearance(phone, align, column, side, style), 2) for style in STYLES if align != 'center'}
    return dict(side=side, align=align, score=round(score, 2), height=height, fits=not fits, overflow=round(overflow, 1),
                tight={key: value for key, value in clear.items() if value < 2})


def bubble_css(phone_key, phone, steps):
    rules = []
    placements = {}
    for step in steps:
        marks = beat_marks(step)
        for beat, target in enumerate(step['targets'], start=1):
            row, column = target
            x = (column + 0.5) / 9 * 100
            for language in LANGUAGES:
                place = place_bubble(phone, marks[beat], target, step['parts'][language][beat - 1], language, f'{phone_key}|{language}|{step["id"]}|{beat}')
                name = f'pa-{step["id"]}-{beat}-{language}'
                placements[name] = place
                vertical = (f'top:calc({(row + 1) / 9 * 100:.4f}% + {BUBBLE_GAP}px)' if place['side'] == 'below'
                            else f'bottom:calc({(9 - row) / 9 * 100:.4f}% + {BUBBLE_GAP}px)')
                rules.append(f'.coach.{name}{{{vertical};width:{bubble_geometry(phone)["width"]}px}}')
                for style in STYLES:
                    spot = style_place(phone, place['align'], column, style)
                    rules.append(f'.lsh-root[data-style="{style["id"]}"] .coach.{name}{{left:calc({x:.4f}% - {spot["base"]:.2f}px);'
                                 f'--tail-base:{spot["base"]:.2f}px}}')
            # B: docked above the board for the top rows, where there is room for it under the header, below it otherwise,
            # with a leader line down the cell's column
            tallest = max(text_lines(step['parts'][language][beat - 1], language, phone['grid']) for language in LANGUAGES) * 20 + 34
            dock = 'above' if row <= 3 and phone['above'] >= tallest else 'below'
            name = f'pb-{step["id"]}-{beat}'
            placements[name] = dict(side=dock)
            # The docked bubble spans the grid; its tail sits in its padding box, the grid less its borders
            rules.append(f'.coach-dock.{name} .coach-tail{{left:calc({x:.4f}% + var(--coach-b) * {2 * x / 100 - 1:.4f} - var(--tail-half))}}')
            if dock == 'below':
                rules.append(f'.coach-leader.{name}{{left:calc({x:.4f}% - 1px);top:calc({(row + 1) / 9 * 100:.4f}% - 2px);bottom:-14px}}')
            else:
                rules.append(f'.coach-leader.{name}{{left:calc({x:.4f}% - 1px);top:-14px;bottom:calc({(9 - row) / 9 * 100:.4f}% - 2px)}}')
    # The layer the bubble rides on lies over each style's grid, outside the board (cyber clips the board and its grid)
    for style in STYLES:
        box = GRID_BOXES[phone_key][style['id']]
        stage = STAGE_BOXES.get(phone_key, {}).get(style['id'], dict(left=0, top=0))
        rules.append(f'.lsh-root[data-style="{style["id"]}"] .coach-layer{{left:{box["left"] - stage["left"]:.2f}px;top:{box["top"] - stage["top"]:.2f}px;'
                     f'width:{box["width"]}px;height:{box["height"]}px}}')
    return '\n'.join(rules), placements


# ---------------------------------------------------------------------------------------------------------------
# The header and the panel, per style and language


def template_screen(screen):
    header, panel = screen['header'], screen['panel']
    for captured, built in SCOPED_HASHES.items():
        panel = panel.replace(f'data-v-{captured}', f'data-v-{built}')
    header = re.sub(r'(data-testid="lesson-title">)[^<]*(</span>)', r'\1{{title}}\2', header)
    header = header.replace('data-testid="back-button"', 'data-testid="back-button" onClick="{{noop}}"')
    panel = re.sub(r'(data-testid="lesson-step-counter"[^>]*>)[^<]*(</span>)', r'\1{{counter}}\2', panel)
    panel = re.sub(r'(data-testid="lesson-step-counter-label"[^>]*>)[^<]*(</span>)', r'\1{{counterLabel}}\2', panel)
    panel = re.sub(r'(<p [^>]*data-testid="lesson-explanation"[^>]*>).*?(</p>)',
                   r'\1<sc-for list="{{parts}}" as="part" hint-placeholder-count="2"><span class="{{part.cls}}">{{part.text}}</span></sc-for>\2',
                   panel, flags=re.S)
    for testid, handler in [('lesson-previous', 'back'), ('lesson-next', 'forward'), ('lesson-primary', 'forward'),
                            ('lesson-replay', 'replay'), ('lesson-secondary', 'noop')]:
        assert panel.count(f'data-testid="{testid}"') == 1, testid
        panel = panel.replace(f'data-testid="{testid}"', f'data-testid="{testid}" onClick="{{{{{handler}}}}}"')
    assert '{{parts}}' in panel and '{{counter}}' in panel and '{{title}}' in header
    return header, panel


# ---------------------------------------------------------------------------------------------------------------
# The artboard

GATES = ['data-paper-fonts', 'data-chalkboard-fonts', 'data-pixel-fonts', 'data-cyber-fonts', 'data-ink-fonts',
         'data-blueprint-fonts', 'data-aurora-fonts']

COACH_CSS = '''
/* The bubble's own layer: the board keeps its place in the page inside a stage that lays it out as the page did; the
   layer lies over the grid, outside the board and its clips, so the bubble can run past them */
.coach-stage{position:relative;display:flex;flex-direction:column;flex-shrink:0;align-self:stretch}
.coach-layer{position:absolute;z-index:30;pointer-events:none}
.coach{position:absolute;z-index:30;pointer-events:auto;display:flex;align-items:flex-end;gap:8px;margin:0;padding:9px 12px;color:var(--color-foreground);font:inherit;font-size:14px;line-height:20px;text-align:left;cursor:pointer;animation:coach-in 180ms ease-out}
.coach-text{flex:1 1 auto;min-width:0}
.coach-count{flex:none;font-size:12px;line-height:20px;font-weight:600;color:var(--color-foreground-secondary);font-variant-numeric:tabular-nums}
.coach-tail{position:absolute;display:block;line-height:0;pointer-events:none}
.coach-tail > .tail{display:none;overflow:visible}
.coach .coach-tail{left:calc(var(--tail-base) - var(--coach-b) - var(--tail-half))}
.coach.below .coach-tail{top:calc(-1 * var(--tail-rise))}
.coach.above .coach-tail{bottom:calc(-1 * var(--tail-rise));transform:scaleY(-1)}
.coach-dock{left:0;right:0}
.coach-dock.below{top:calc(100% + 14px)}
.coach-dock.above{bottom:calc(100% + 14px)}
.coach-leader{position:absolute;z-index:29;width:0;border-left:2px dashed var(--color-primary);pointer-events:none}
.coach-leader::after{content:"";position:absolute;left:-5px;width:8px;height:8px;border-radius:50%;background:var(--color-primary)}
.coach-leader.down::after{bottom:-4px}
.coach-leader.up::after{top:-4px}
@keyframes coach-in{from{opacity:0;transform:translateY(3px)}}
.lsh-root[data-motion="off"] .coach{animation:none}
.part-past{color:var(--color-foreground-secondary)}
.part-now{color:var(--color-foreground);background:var(--color-primary-light);box-shadow:inset 0 -2px 0 var(--color-primary);border-radius:3px;padding:0 2px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.part-plain{color:var(--color-foreground)}
.part-hint{display:block;margin-top:2px;font-size:12.5px;line-height:1.5;color:var(--color-foreground-secondary)}
.part-hint-only{display:block;font-size:13px;line-height:1.6;color:var(--color-foreground-secondary)}
/* C and D grow the explanation a part at a time; where it outgrows the panel (a short phone), the newest part stays in view */
.lsh-root:is([data-way="c"], [data-way="d"]) [data-testid="lesson-explanation-region"]{display:flex;flex-direction:column-reverse}
'''

BOARD_CSS = '''
body{margin:0}
.sc{box-sizing:border-box;display:flex;gap:28px;padding:24px;background:#E8E6E1;color:#1F1E1B;font:14px/1.45 -apple-system,'PingFang TC','Noto Sans TC',system-ui,sans-serif}
.sc *{box-sizing:border-box}
.sc .side{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:12px}
.sc h1{margin:0;font-size:21px;line-height:1.3;font-weight:700}
.sc .sub{margin:0;font-size:13px;color:#4A463F}
.sc .lab{margin:4px 0 0;font-size:12px;font-weight:700;letter-spacing:.04em;color:#5F5B53}
.sc .row{display:flex;flex-wrap:wrap;gap:6px}
.sc .chip{min-height:38px;padding:0 13px;border:0;border-radius:999px;background:#FFFFFF;color:#34322D;font:500 13.5px/1.2 -apple-system,'PingFang TC','Noto Sans TC',system-ui,sans-serif;box-shadow:0 1px 3px rgba(20,20,20,.14);cursor:pointer;text-align:left}
.sc .chip.on{background:#1F1E1B;color:#FFFFFF}
.sc .tool{display:flex;align-items:center;gap:8px;min-height:38px;padding:0 13px;border:0;border-radius:999px;background:#FFFFFF;color:#34322D;font:500 13.5px/1 -apple-system,'PingFang TC','Noto Sans TC',system-ui,sans-serif;box-shadow:0 1px 3px rgba(20,20,20,.14);cursor:pointer}
.sc .knob{position:relative;display:block;width:30px;height:18px;border-radius:9px;background:#D6D3CC}
.sc .knob::after{content:'';position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#FFFFFF;box-shadow:0 1px 2px rgba(0,0,0,.2);transition:transform .2s}
.sc .tool.on .knob{background:#1F1E1B}
.sc .tool.on .knob::after{transform:translateX(12px)}
.sc .card{padding:12px 14px;border-radius:12px;background:#FFFFFF;font-size:13px;color:#34322D}
.sc .card p{margin:0}
.sc .card p + p{margin-top:6px}
.sc .card b{color:#1F1E1B}
.sc .parts{margin:0;padding-left:20px;font-size:13px;color:#34322D}
.sc .parts li + li{margin-top:3px}
.sc .was{margin:6px 0 0;font-size:12px;color:#5F5B53}
.sc .phone{position:relative;flex:none;overflow:hidden;border-radius:30px;box-shadow:0 0 0 6px #161618,0 24px 50px -18px rgba(0,0,0,.45)}
.lsh-root{position:absolute;inset:0;overflow:hidden}
.lsh-body{position:relative;width:100%;height:100%;overflow:hidden;contain:paint}
'''

WAY_NOTES = {
    'a': ['<b>前進</b>：點對話框、點盤面，或按「下一步」／右箭頭；左箭頭回上一拍，重播鈕回第一拍。進到這步就是第一拍，所以每步要點的次數等於拍數：X-Wing 2 下、XY 鏈 6 下、隱性三數組 2 下（最後一下換到下一步）。',
          '<b>對話框放哪</b>：每一拍一個，6 種位置：水平依格子在第 1–3、4–6、7–9 欄分靠左、置中、靠右，垂直放格子上方或下方，看哪一邊蓋到這一步標出的格子、連線最少，而且整個放得進格線；那一格本身永遠不蓋。',
          '<b>走完時</b>：最後一拍的對話框留在格子旁，說明欄出現整段完整的說明；跟導覽列、「跳到練習」都不衝突。',
          '<b>取捨</b>：眼睛一直在格子附近，最直接。對話框會蓋住它上下兩三列裡還沒講到的格子。390 寬時上方有空間；320 × 568 標題列和盤面之間沒有空間，第 1 列的對話框只能放到格子下方。'],
    'b': ['<b>前進</b>：同 A。對話框固定在盤面上方或下方，一條虛線從對話框沿著那一欄連到格子。',
          '<b>對話框放哪</b>：390 寬時，第 1–4 列的格子放盤面上方，其餘放下方；320 × 568 上方沒有空間，一律放下方。',
          '<b>走完時</b>：同 A。',
          '<b>取捨</b>：盤面內部只多一條虛線。但格子在上半部而對話框在下方時，虛線要穿過大半個盤面；320 × 568 時對話框疊在說明欄上緣。眼睛仍要在盤面邊緣和格子之間移動。B 的對話框跟 A、D 一樣畫在盤面外的那一層，賽博龐克不會裁到它。'],
    'c': ['<b>前進</b>：點盤面，或按「下一步」／右箭頭；左箭頭回上一拍。盤面上不加任何東西，點的次數同 A。',
          '<b>走完時</b>：說明欄是整段完整的說明，最後一句用亮起格的顏色標著，前面的變淡。',
          '<b>取捨</b>：完全不擋盤面，最接近現在的畫面；但眼睛還是要在盤面和下面的說明欄之間來回，只是靠顏色幫忙對照。320 × 568 時說明欄只放得下一兩行，前面的句子會捲出去，只看得到最新那句。'],
    'd': ['<b>前進</b>：同 A。對話框說這一拍的那句，說明欄同時一句一句長出來，這一句用亮起格的顏色標著、前面的變淡。',
          '<b>走完時</b>：說明欄是整段完整的說明；最後的對話框留在格子旁。',
          '<b>取捨</b>：眼睛可以留在格子旁，想回頭看前面講了什麼也找得到。同一句同時出現在兩處，畫面比較滿；對話框擋到的範圍同 A。',
          '<b>小螢幕</b>：320 × 568 改成說明欄只放講過的句子，見那一塊設計板。'],
    'd_compact': ['<b>前進</b>：同 A。對話框說這一拍的那句。',
                  '<b>小螢幕的說明欄（owner 選 D 後改）</b>：320 × 568 的說明欄只放得下一兩行，若照 390 寬的做法，裡面只看得到正在講的那句，跟對話框一字不差。所以這裡說明欄只放「講過的句子」：第一拍時是一行「講過的句子會留在這裡」，之後每點一下，剛才那句就從對話框移進說明欄，最新的在最下面，往上捲看得到更早的。',
                  '<b>理由</b>：正在講的只在格子旁出現一次，不重複；D「可以回頭看前面講了什麼」的好處留著，而且回頭看的就是剛剛讀過、已經不在對話框裡的那句。',
                  '<b>走完時</b>：最後一句在對話框，前面的都在說明欄；按「下一步」到下一步。'],
}


def build(phone_key):
    phone = PHONES[phone_key]
    assets = json.load(open(ASSETS))
    app_css = rewrite_css(open(APP_CSS).read(), assets, phone['width'], phone['height'])
    screens = json.load(open(os.path.join(DATA, 'screens.json')))
    placement_css, placements = bubble_css(phone_key, phone, STEPS)

    boards, flags = [], {}
    for step in STEPS:
        # The bubble, its leader line and a tap on the board ride on the board's grid, so they follow its size
        tails = ''.join(tail_svg(style)[0] for style in STYLES)
        overlay = ('<sc-if value="{{ov.bubble}}" hint-placeholder-val="{{false}}"><button type="button" class="{{ov.bubbleCls}}" '
                   f'aria-label="{{{{ov.label}}}}" onClick="{{{{forward}}}}"><span class="coach-tail" aria-hidden="true">{tails}</span>'
                   '<span class="coach-text">{{ov.text}}</span><span class="coach-count">{{ov.count}}</span></button></sc-if>'
                   '<sc-if value="{{ov.leader}}" hint-placeholder-val="{{false}}"><span class="{{ov.leaderCls}}" aria-hidden="true"></span></sc-if>')
        for framed in (False, True):
            shell, step_flags = template_board(step, framed)
            flags[('blueprint-' if framed else '') + step['id']] = step_flags
            shell = f'<div class="coach-stage">{shell}<div class="coach-layer">{overlay}</div></div>'
            group = 'boardBlueprint' if framed else 'boardPlain'
            boards.append(f'<sc-if value="{{{{is.{step["id"]}}}}}" hint-placeholder-val="{{{{false}}}}"><sc-if value="{{{{{group}}}}}" hint-placeholder-val="{{{{false}}}}">{shell}</sc-if></sc-if>')

    headers, panels = [], []
    for style in STYLES:
        for language in LANGUAGES:
            key = f'{style["id"]}-{language}'
            header, panel = template_screen(screens[key])
            headers.append(f'<sc-if value="{{{{screenIs.{style["id"]}_{language.replace("-", "_")}}}}}" hint-placeholder-val="{{{{false}}}}">{header}</sc-if>')
            panels.append(f'<sc-if value="{{{{screenIs.{style["id"]}_{language.replace("-", "_")}}}}}" hint-placeholder-val="{{{{false}}}}">{panel}</sc-if>')
    screen_open = screens['minimal-zh-Hant']['screenOpen']

    gates = ' '.join(f'{gate}="ready"' for gate in GATES)
    phone_markup = (f'<div class="phone" style="width: {phone["width"]}px; height: {phone["height"]}px">'
                    f'<div class="{{{{rootCls}}}}" lang="{{{{lang}}}}" data-style="{{{{styleId}}}}" data-color-theme="{{{{theme}}}}" data-motion="{{{{motionAttr}}}}" data-way="{{{{wayAttr}}}}" {gates} '
                    f'style="{phone_units(phone["width"], phone["height"])}">'
                    '<div class="lsh-body"><div class="app-safe-area max-w-screen-sm h-dvh mx-auto">'
                    '<div class="h-full overflow-y-auto overscroll-y-contain" data-skin="page-ruled page-scroller"><div class="h-full overflow-y-auto">'
                    + screen_open + ''.join(headers) + '<div class="flex-[5_1_0px] -mb-(--game-page-gap)"></div>'
                    '<div style="display: contents" onClick="{{boardTap}}">' + ''.join(boards) + '</div>'
                    + ''.join(panels) + '</div></div></div></div></div></div></div>')

    side = ('<div class="side">'
            f'<h1>說明跟著拍走・{phone["label"]}</h1>'
            '<p class="sub">owner 選了 D。每一拍點一下才前進；對話框和箭頭是一個外框，9 種風格各用自己的卡片語彙。A／B／C 留作對照。盤面、標題列、說明欄都取自 App 開發版，樣式是正式建置。</p>'
            + ''.join(f'<p class="sub">{line}</p>' for line in coach_notes(phone))
            + '<p class="lab">做法</p><div class="row" role="group" aria-label="做法"><sc-for list="{{ways}}" as="way" hint-placeholder-count="4">'
            '<button type="button" class="{{way.cls}}" aria-pressed="{{way.pressed}}" onClick="{{way.pick}}">{{way.label}}</button></sc-for></div>'
            '<div class="card"><sc-for list="{{wayNotes}}" as="note" hint-placeholder-count="3"><p>{{note.text}}</p></sc-for></div>'
            '<p class="lab">步驟</p><div class="row" role="group" aria-label="步驟"><sc-for list="{{steps}}" as="item" hint-placeholder-count="3">'
            '<button type="button" class="{{item.cls}}" aria-pressed="{{item.pressed}}" onClick="{{item.pick}}">{{item.label}}</button></sc-for></div>'
            '<div class="card"><ol class="parts"><sc-for list="{{copy}}" as="line" hint-placeholder-count="2"><li>{{line.zh}}<br>{{line.en}}</li></sc-for></ol>'
            '<p class="was">現在的說明：{{wasZh}}</p></div>'
            '<p class="lab">風格與顯示</p><div class="row" role="group" aria-label="風格"><sc-for list="{{styles}}" as="item" hint-placeholder-count="3">'
            '<button type="button" class="{{item.cls}}" aria-pressed="{{item.pressed}}" onClick="{{item.pick}}">{{item.label}}</button></sc-for></div>'
            '<div class="row"><sc-for list="{{modes}}" as="item" hint-placeholder-count="2">'
            '<button type="button" class="{{item.cls}}" aria-pressed="{{item.pressed}}" onClick="{{item.pick}}">{{item.label}}</button></sc-for>'
            '<sc-for list="{{languages}}" as="item" hint-placeholder-count="2">'
            '<button type="button" class="{{item.cls}}" aria-pressed="{{item.pressed}}" onClick="{{item.pick}}">{{item.label}}</button></sc-for>'
            '<button type="button" class="{{motionCls}}" aria-pressed="{{motionPressed}}" onClick="{{toggleMotion}}"><span class="knob" aria-hidden="true"></span><span>{{motionLabel}}</span></button></div>'
            '</div>')

    width = phone['width'] + 24 * 2 + 28 + 360
    height = 1040
    body = f'<div class="sc" style="width: {width}px; min-height: {height}px">' + side + phone_markup + '</div>'

    script = SCRIPT.replace('__DATA__', json.dumps(dict(
        steps=[dict(id=step['id'], label=step['label'], counter=step['counter'], title=step['title'], parts=step['parts'], was=step['was'],
                    targets=step['targets']) for step in STEPS],
        ways=WAYS, wayNotes=dict(WAY_NOTES, d=WAY_NOTES['d_compact'] if phone_key == '320' else WAY_NOTES['d']), hints=HINTS, compact=phone_key == '320', flags=flags,
        placements={name: place['side'] for name, place in placements.items()},
        align={name: place['align'] for name, place in placements.items() if 'align' in place},
        styles=[dict(id=style['id'], label=style['label'], modes=[dict(label=label, dark=dark) for label, dark in style['modes']],
                     theme=screens[f'{style["id"]}-zh-Hant']['root'].get('data-color-theme')) for style in STYLES],
    ), ensure_ascii=False))
    html = ('<!doctype html>\n<html lang="zh-Hant">\n<head>\n<meta charset="utf-8">\n<title>說明跟著拍走・' + phone['label'] + '</title>\n'
            '<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n<style>\n'
            + app_css + '\n' + BOARD_CSS + '\n' + COACH_CSS + '\n' + '\n'.join(style_bubble_css(style) for style in STYLES) + '\n' + placement_css + '\n</style>\n</helmet>\n' + body + '\n</x-dc>\n'
            + '<script type="text/x-dc" data-dc-script data-props=\'{"$preview":{"width":' + str(width) + ',"height":' + str(height) + '}}\'>\n'
            + script + '\n</script>\n</body>\n</html>\n')
    name = f'StepCoach{phone_key}.dc.html'
    open(os.path.join(PROJECT, name), 'w').write(html)
    print(name, len(html), width, height)
    for key, place in placements.items():
        if key.startswith('pa-'):
            print('  ', phone_key, key, place)


SCRIPT = '''
const DATA = __DATA__;
const LANGS = ['zh-Hant', 'en'];
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { way: 3, step: 0, beat: 1, joinBeat: 1, style: 0, modes: {}, lang: 0, motion: true };
  }
  go(change) { this.setState(change); }
  forward() {
    const state = this.state;
    const step = DATA.steps[state.step];
    if (state.beat < step.targets.length) this.go({ beat: state.beat + 1, joinBeat: state.beat + 1 });
    else this.go({ step: (state.step + 1) % DATA.steps.length, beat: 1, joinBeat: 1 });
  }
  back() {
    const state = this.state;
    if (state.beat > 1) { this.go({ beat: state.beat - 1, joinBeat: 0 }); return; }
    const previous = (state.step + DATA.steps.length - 1) % DATA.steps.length;
    this.go({ step: previous, beat: DATA.steps[previous].targets.length, joinBeat: 0 });
  }
  boardFlags(stepId, beat, joining) {
    const out = {};
    const flags = DATA.flags[stepId];
    Object.keys(flags).forEach((key) => {
      const flag = flags[key];
      const index = flag.beatState[beat];
      if (flag.kind === 'text') { out[key] = flag.states[index]; return; }
      if (flag.kind === 'swap') { const swap = {}; for (let i = 0; i < flag.count; i++) swap['s' + i] = i === index; out[key] = swap; return; }
      const cell = {};
      flag.values[index].forEach((value, i) => { cell['a' + i] = value === undefined ? null : value; });
      for (let i = 0; i < flag.inners; i++) cell['i' + i] = flag.inner[index] === i;
      cell.joining = joining && index !== flag.beatState[beat - 1] ? '' : null;
      out[key] = cell;
    });
    return out;
  }
  renderVals() {
    const state = this.state;
    const step = DATA.steps[state.step];
    const style = DATA.styles[state.style];
    const modeIndex = state.modes[style.id] || 0;
    const lang = LANGS[state.lang];
    const way = DATA.ways[state.way].id;
    const total = step.targets.length;
    const beat = state.beat;
    const last = beat === total;
    const hints = DATA.hints[lang];
    const joining = state.motion && state.joinBeat === beat;
    const bd = {};
    const bdb = {};
    DATA.steps.forEach((item) => {
      const shown = item.id === step.id ? beat : item.targets.length;
      bd[item.id] = this.boardFlags(item.id, shown, item.id === step.id && joining);
      bdb[item.id] = this.boardFlags('blueprint-' + item.id, shown, item.id === step.id && joining);
    });
    const is = {};
    DATA.steps.forEach((item) => { is[item.id] = item.id === step.id; });
    const screenIs = {};
    DATA.styles.forEach((item) => LANGS.forEach((language) => { screenIs[item.id + '_' + language.replace('-', '_')] = item.id === style.id && language === lang; }));
    const text = step.parts[lang][beat - 1];
    const bubbleWay = way === 'a' || way === 'b' || way === 'd';
    const placeA = 'pa-' + step.id + '-' + beat + '-' + lang;
    const placeB = 'pb-' + step.id + '-' + beat;
    const sideA = DATA.placements[placeA];
    const sideB = DATA.placements[placeB];
    const ov = {
      bubble: bubbleWay,
      bubbleCls: way === 'b' ? 'coach coach-dock ' + sideB + ' ' + placeB : 'coach ' + sideA + ' al-' + DATA.align[placeA] + ' ' + placeA,
      text: text,
      count: beat + '/' + total,
      label: text,
      leader: way === 'b',
      leaderCls: 'coach-leader ' + placeB + ' ' + (sideB === 'below' ? 'up' : 'down')
    };
    const sep = lang === 'en' ? ' ' : '';
    let parts;
    if (way === 'a' || way === 'b') {
      parts = last
        ? [{ text: step.parts[lang].join(sep), cls: 'part-plain' }, { text: hints.last, cls: 'part-hint' }]
        : [{ text: hints.more + ' · ' + beat + '/' + total, cls: 'part-hint-only' }];
    } else if (way === 'd' && DATA.compact) {
      // A short phone's panel holds a line or two: it keeps what has been said, and what is being said stays in the bubble
      parts = step.parts[lang].slice(0, beat - 1).map((part, index) => ({ text: part + (index < beat - 2 ? sep : ''), cls: 'part-past' }));
      if (beat === 1) parts.push({ text: hints.bubble, cls: 'part-hint-only' });
    } else {
      parts = step.parts[lang].slice(0, beat).map((part, index) => ({ text: part + (index < beat - 1 ? sep : ''), cls: index === beat - 1 ? 'part-now' : 'part-past' }));
      // C has nothing on the board to tap, so its first beat says so; D's bubble carries the count
      if (way === 'c' && beat === 1 && !last) parts.push({ text: hints.board, cls: 'part-hint' });
    }
    const zh = lang === 'zh-Hant';
    return {
      rootCls: 'lsh-root' + (style.modes[modeIndex].dark ? ' dark' : ''),
      lang: lang,
      styleId: style.id,
      theme: style.theme,
      motionAttr: state.motion ? 'on' : 'off',
      wayAttr: way,
      bd: bd, bdb: bdb, is: is, screenIs: screenIs, ov: ov, parts: parts,
      boardPlain: style.id !== 'blueprint',
      boardBlueprint: style.id === 'blueprint',
      title: step.title[lang],
      counter: step.counter[0] + ' / ' + step.counter[1],
      counterLabel: zh ? '第 ' + step.counter[0] + ' 步，共 ' + step.counter[1] + ' 步' : 'Step ' + step.counter[0] + ' of ' + step.counter[1],
      forward: () => this.forward(),
      back: () => this.back(),
      replay: () => this.go({ beat: 1, joinBeat: 1 }),
      noop: () => {},
      boardTap: (event) => { if (event.target.closest && event.target.closest('button')) return; this.forward(); },
      ways: DATA.ways.map((item, index) => ({ label: item.label, cls: 'chip' + (index === state.way ? ' on' : ''), pressed: index === state.way, pick: () => this.go({ way: index, beat: 1, joinBeat: 1 }) })),
      wayNotes: DATA.wayNotes[way].map((note) => ({ text: note.replace(/<[^>]+>/g, '') })),
      steps: DATA.steps.map((item, index) => ({ label: item.label, cls: 'chip' + (index === state.step ? ' on' : ''), pressed: index === state.step, pick: () => this.go({ step: index, beat: 1, joinBeat: 1 }) })),
      copy: step.parts['zh-Hant'].map((part, index) => ({ zh: part, en: step.parts.en[index] })),
      wasZh: step.was['zh-Hant'],
      styles: DATA.styles.map((item, index) => ({ label: item.label, cls: 'chip' + (index === state.style ? ' on' : ''), pressed: index === state.style, pick: () => this.go({ style: index, beat: 1, joinBeat: 1 }) })),
      modes: style.modes.length > 1 ? style.modes.map((item, index) => ({ label: item.label, cls: 'chip' + (index === modeIndex ? ' on' : ''), pressed: index === modeIndex, pick: () => this.go({ modes: Object.assign({}, state.modes, { [style.id]: index }) }) })) : [],
      languages: [['中文', 0], ['English', 1]].map((item) => ({ label: item[0], cls: 'chip' + (item[1] === state.lang ? ' on' : ''), pressed: item[1] === state.lang, pick: () => this.go({ lang: item[1] }) })),
      motionCls: 'tool' + (state.motion ? ' on' : ''),
      motionPressed: state.motion,
      motionLabel: state.motion ? '動態效果 開' : '動態效果 關',
      toggleMotion: () => this.go({ motion: !state.motion, beat: 1, joinBeat: 1 })
    };
  }
}
'''

for phone_key in PHONES:
    build(phone_key)
