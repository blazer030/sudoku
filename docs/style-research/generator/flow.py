# Option C followed all the way down: Settings → 選擇風格 → one style's own page, three phones side
# by side and sharing one state, so choosing on the right updates the row on the left.
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import picker as P
from icons import static_icon

# What the detail page previews: page, board, lines, given digits, the player's digit (theme accent),
# the selected cell, and the digit font. Two-mode styles list light first.
PREVIEW = {
    'Minimal': {'font': "'Noto Sans TC', sans-serif", 'radius': '10px', 'modes': [
        {'bg': '#F5F4F1', 'board': '#FFFFFF', 'line': '#D9D6CF', 'fg': '#1A1918', 'sel': 'rgba(23,96,55,.14)'},
        {'bg': '#111110', 'board': '#1D1D1B', 'line': '#3A3936', 'fg': '#F3F2EE', 'sel': 'rgba(122,193,146,.18)'}],
        'dark': ['#7AC192', '#85B5EE', '#C1A5EE', '#E1A66C', '#ED9AB1', '#75BEBE']},
    'Tactile': {'font': "'Noto Sans TC', sans-serif", 'radius': '8px', 'modes': [
        {'bg': '#EBE7E0', 'board': '#FCFBF8', 'line': '#D0C9BD', 'fg': '#2A2724', 'sel': 'rgba(31,92,58,.14)'},
        {'bg': '#1A1C1F', 'board': '#282B30', 'line': '#3C4046', 'fg': '#EDEAE5', 'sel': 'rgba(156,222,180,.16)'}],
        'dark': ['#9CDEB4', '#ADCDF5', '#F7B89D', '#B7CBE5']},
    'Paper': {'font': "'Caveat', 'LXGW WenKai TC', cursive", 'radius': '2px', 'modes': [
        {'bg': '#F4EDE0', 'board': '#FBF7EF', 'line': '#CFDCE4', 'fg': '#2F2C35', 'sel': 'rgba(43,74,122,.10)'},
        {'bg': '#201D19', 'board': '#2A2621', 'line': '#2B343B', 'fg': '#F9F3E8', 'sel': 'rgba(191,211,244,.12)'}],
        'dark': ['#BFD3F4', '#ADDFBF', '#F8C3CA']},
    'Pixel': {'font': "'Press Start 2P', monospace", 'radius': '0px', 'small': True, 'modes': [
        {'bg': '#9BBC0F', 'board': '#9BBC0F', 'line': '#0F380F', 'fg': '#0F380F', 'sel': '#8BAC0F'},
        {'bg': '#000000', 'board': '#000000', 'line': '#FCFCFC', 'fg': '#FCFCFC', 'sel': '#1E1E3C'}],
        'light': ['#0F380F', '#1F1F1F', '#3B1F14', '#241640'], 'lightBg': ['#9BBC0F', '#C4CFA1', '#F2E3C6', '#E4DCF5'],
        'dark': ['#F8B800', '#3CBCFC', '#F87858', '#B8B8F8']},
    'Cyber': {'font': "'Orbitron', sans-serif", 'radius': '0px', 'modes': [
        {'bg': '#07070D', 'board': '#0E0F1C', 'line': '#FF2BD6', 'fg': '#E6F6FF', 'sel': 'rgba(252,238,10,.12)'}],
        'fixedAccent': '#00F0FF'},
    'Ink': {'font': "'EB Garamond', 'Times New Roman', serif", 'radius': '4px', 'italic': True, 'modes': [
        {'bg': '#F2ECDF', 'board': '#F7F2E7', 'line': '#1E1B16', 'fg': '#1E1B16', 'sel': 'rgba(179,38,30,.10)'}],
        'fixedAccent': '#2C3E5C'},
    'Chalk': {'font': "'Caveat Brush', cursive", 'radius': '10px', 'modes': [
        {'bg': '#2E4B3C', 'board': '#2E4B3C', 'line': 'rgba(244,241,232,.65)', 'fg': '#F4F1E8', 'sel': 'rgba(247,200,115,.16)', 'acc': '#F7C873'},
        {'bg': '#F5F6F3', 'board': '#FFFFFF', 'line': 'rgba(31,35,40,.6)', 'fg': '#1F2328', 'sel': 'rgba(29,95,194,.10)', 'acc': '#1D5FC2'}]},
    'Blueprint': {'font': "'IBM Plex Mono', monospace", 'radius': '0px', 'modes': [
        {'bg': '#123F78', 'board': '#123F78', 'line': '#F2F7FF', 'fg': '#F2F7FF', 'sel': 'rgba(255,209,102,.16)'},
        {'bg': '#FAFBFC', 'board': '#FFFFFF', 'line': '#0F3A73', 'fg': '#0F3A73', 'sel': 'rgba(192,57,43,.10)'}],
        'darkBg': ['#123F78', '#0E4D5C', '#2B3A4E', '#5A3A22'], 'lightFg': ['#0F3A73', '#0B5563', '#2B3A4E', '#6B3A1E'],
        'darkAcc': '#FFD166', 'lightAcc': '#C0392B'},
    'Aurora': {'font': "'Outfit', sans-serif", 'radius': '12px', 'modes': [
        {'bg': '#060914', 'board': 'rgba(255,255,255,.07)', 'line': 'rgba(255,255,255,.12)', 'fg': '#F2F5FF', 'sel': 'rgba(168,151,255,.22)'},
        {'bg': '#EEF0F7', 'board': 'rgba(255,255,255,.7)', 'line': 'rgba(21,26,45,.12)', 'fg': '#151A2D', 'sel': 'rgba(91,63,224,.14)'}],
        'dark': ['#A897FF', '#4FE3C1', '#FF8CC6', '#FFB86B'], 'light': ['#5B3FE0', '#0A6F61', '#C2185B', '#A84808']},
}

CSS = P.CSS.replace('.frame{width:430px;padding:20px;background:#E8E6E1}', '') + r'''
.flow{display:flex;gap:40px;width:1290px;padding:20px;background:#E8E6E1}
.col{display:flex;flex-direction:column;gap:12px}
.step{display:flex;align-items:center;gap:8px;height:28px;font:600 14px/1 'Noto Sans TC',sans-serif;color:#3D3A34}
.step b{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:#1F1E1B;color:#FFFFFF;font-size:12px}
.current.flash{border-radius:12px;box-shadow:0 0 0 2px #176037}
.pcard.viewing{border-color:#176037}
.usetag{position:absolute;top:10px;right:10px;padding:2px 8px;border-radius:999px;background:#176037;color:#FFFFFF;font-size:11px;font-weight:600}
.hero{display:flex;flex-direction:column;align-items:center;gap:10px;padding:6px 0 2px;text-align:center}
.hero .aiw{width:104px;height:104px;border-radius:24%;box-shadow:0 6px 18px rgba(0,0,0,.22)}
.hname{margin:0;font-size:22px;font-weight:700}
.hmood{margin:0;font-size:14px;color:#5E5A55}
.preview{display:flex;flex-direction:column;align-items:center;gap:12px;padding:20px 16px;border-radius:16px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}
.pboard{display:grid;grid-template-columns:repeat(3,52px);grid-template-rows:repeat(3,52px);border:2px solid;overflow:hidden}
.pboard span{display:flex;align-items:center;justify-content:center;font-size:24px;border-right:1px solid;border-bottom:1px solid}
.pboard span:nth-child(3n){border-right:0}
.pboard span:nth-child(n+7){border-bottom:0}
.pboard.small span{font-size:15px}
.pboard .en{font-weight:600}
.pboard.italic .en{font-style:italic}
.pkeys{display:flex;gap:8px}
.pkeys span{display:flex;align-items:center;justify-content:center;width:40px;height:40px;font-size:18px;border:1.5px solid}
.pkeys.small span{font-size:12px}
.usebtn{display:flex;align-items:center;justify-content:center;width:100%;height:52px;border:0;border-radius:14px;background:#176037;color:#FFFFFF;font-size:16px;font-weight:600;cursor:pointer}
.usebtn:disabled{background:#E4E2DC;color:#5E5A55;cursor:default}
.inote{display:flex;align-items:center;gap:12px;font-size:13px;line-height:1.45;color:#5E5A55}
.inote .aiw{width:40px;height:40px}
'''


def icon_for(style_key, suffix):
    svg, values = static_icon(style_key, 0, suffix + style_key)
    themed = P.THEMED_VAR.get(style_key)
    if themed:
        values = ';'.join(part for part in values.split('; ') if not part.startswith(themed + ':'))
        values = (values + '; ' if values else '') + themed + ': {{iconColor.' + style_key + '}}'
    return '<span class="aiw"' + (' style="' + values + '"' if values else '') + '>' + svg + '</span>'


def switch(prefix, flag_root, suffix):
    return ''.join('<sc-if value="{{' + flag_root + '.' + s['key'] + '}}" hint-placeholder-val="{{' + ('true' if s['key'] == 'Pixel' else 'false') + '}}">' + icon_for(s['key'], suffix) + '</sc-if>' for s in P.STYLES)


SETTINGS = ('<div class="shead"><button type="button" class="back">' + P.ICON_BACK + '<span>返回</span></button><span class="stitle">設定</span><span></span></div>\n<div class="sscroll">\n<section>\n<h2 class="gh">' + P.ICON_PALETTE + '<span>外觀</span></h2>\n<div class="card">\n'
            '<span class="lab">風格</span>\n<button type="button" class="{{rowCls}}">' + switch('row', 'usingIs', 'R')
            + '<span class="ctext"><b>{{using.name}}</b><small>{{using.summary}}</small></span>' + P.ICON_NEXT + '</button>\n'
            '<p class="inote mt">深淺色和色彩主題都在風格頁裡選，這裡只顯示目前的設定。</p>\n</div>\n</section>\n' + P.LANGUAGE + '\n</div>')


def list_card(style):
    key = style['key']
    return (f'<button type="button" class="{{{{list.{key}.cls}}}}" aria-pressed="{{{{list.{key}.pressed}}}}" onClick="{{{{list.{key}.pick}}}}">'
            + icon_for(key, 'L') + '<span class="pname">' + style['name'] + '</span><span class="pmood">' + style['mood'] + '</span><span class="pcaps">' + style['caps'] + '</span>'
            + f'<sc-if value="{{{{list.{key}.inUse}}}}" hint-placeholder-val="{{{{false}}}}"><span class="usetag">使用中</span></sc-if></button>')


LIST = ('<div class="shead"><button type="button" class="back">' + P.ICON_BACK + '<span>返回</span></button><span class="stitle">選擇風格</span><span></span></div>\n<div class="sscroll">\n'
        + '\n'.join('<p class="grouplab">' + group + '</p>\n<div class="pgrid">' + ''.join(list_card(s) for s in P.STYLES if s['group'] == group) + '</div>' for group in ['經典', '特色'])
        + '\n</div>')

DETAIL = ('<div class="shead"><button type="button" class="back">' + P.ICON_BACK + '<span>返回</span></button><span class="stitle">{{detail.name}}</span><span></span></div>\n<div class="sscroll">\n'
          '<div class="hero">' + switch('hero', 'viewingIs', 'H') + '<p class="hname">{{detail.name}}</p><p class="hmood">{{detail.mood}}</p></div>\n'
          '<div class="preview" style="background: {{pv.bg}}; color: {{pv.fg}}; font-family: {{pv.font}}">'
          '<div class="{{pv.boardCls}}" style="border-color: {{pv.line}}; border-radius: {{pv.radius}}; background: {{pv.board}}">'
          '<sc-for list="{{pv.cells}}" as="cell" hint-placeholder-count="9"><span class="{{cell.cls}}" style="border-color: {{pv.line}}; color: {{cell.color}}; background: {{cell.bg}}">{{cell.t}}</span></sc-for></div>'
          '<div class="{{pv.keysCls}}"><sc-for list="{{pv.keys}}" as="key" hint-placeholder-count="5"><span style="border-color: {{pv.line}}; border-radius: {{pv.radius}}; background: {{key.bg}}; color: {{key.color}}">{{key.t}}</span></sc-for></div>'
          '</div>\n'
          '<div class="card">\n<span class="lab">深淺色</span>\n'
          '<sc-if value="{{hasTwoModes}}" hint-placeholder-val="{{true}}"><div class="segc" role="group" aria-label="深淺色"><sc-for list="{{modes}}" as="mode" hint-placeholder-count="2"><button type="button" class="{{mode.cls}}" aria-pressed="{{mode.pressed}}" onClick="{{mode.pick}}">{{mode.label}}</button></sc-for></div></sc-if>\n'
          '<sc-if value="{{hasOneMode}}" hint-placeholder-val="{{false}}"><p class="fixed">{{oneModeNote}}</p></sc-if>\n'
          '<span class="lab mt">色彩主題</span>\n'
          '<sc-if value="{{hasThemes}}" hint-placeholder-val="{{true}}"><div class="swatches"><sc-for list="{{themes}}" as="theme" hint-placeholder-count="4"><button type="button" class="{{theme.cls}}" aria-label="{{theme.label}}" aria-pressed="{{theme.pressed}}" style="background: {{theme.color}}" onClick="{{theme.pick}}">' + P.ICON_CHECK + '</button></sc-for></div></sc-if>\n'
          '<sc-if value="{{isFixed}}" hint-placeholder-val="{{false}}"><div class="fixed"><span class="strip" aria-hidden="true"><sc-for list="{{fixedColors}}" as="chip" hint-placeholder-count="5"><i style="background: {{chip.color}}"></i></sc-for></span><span>這個風格的配色是固定的</span></div></sc-if>\n'
          '<span class="lab mt">App 圖示</span>\n<p class="inote">{{detail.iconNote}}</p>\n'
          '</div>\n'
          '<button type="button" class="usebtn" disabled="{{detail.inUse}}" onClick="{{detail.use}}">{{detail.useLabel}}</button>\n'
          '</div>')

LOGIC = r'''
const STYLES = __STYLES__;
const PREVIEW = __PREVIEW__;
const ICON_NOTES = { Minimal: '沿用現在的棋盤格圖示，跟著主題色換顏色', Tactile: '凸起的方塊盤，中間那顆是主題色', Paper: '活頁紙上手畫的九宮格，跟著墨水色換顏色',
  Pixel: '像素九宮格，跟著卡匣配色和模式換', Cyber: '固定一款霓虹圖示', Ink: '固定一款：圓相加朱紅印章', Chalk: '黑板和白板各一款',
  Blueprint: '製圖九宮格，跟著紙色和模式換', Aurora: '極光上的玻璃圓角方塊，跟著主題色換' };
const GIVEN = ['5', '3', '', '6', '', '', '', '9', '8'];
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { using: 'Pixel', viewing: 'Pixel', theme: {}, mode: {} };
  }
  accent(key, themeIndex, modeIndex) {
    const look = PREVIEW[key];
    const style = STYLES.filter((item) => item.key === key)[0];
    if (look.fixedAccent) return look.fixedAccent;
    if (look.modes[modeIndex].acc) return look.modes[modeIndex].acc;
    if (key === 'Blueprint') return modeIndex === 0 ? look.darkAcc : look.lightAcc;
    const darkIndex = key === 'Pixel' || key === 'Minimal' || key === 'Tactile' || key === 'Paper' ? 1 : 0;
    if (modeIndex === darkIndex && look.dark) return look.dark[themeIndex];
    if (look.light) return look.light[themeIndex];
    return style.themes[themeIndex][1];
  }
  renderVals() {
    const state = this.state;
    const using = STYLES.filter((style) => style.key === state.using)[0];
    const detail = STYLES.filter((style) => style.key === state.viewing)[0];
    const themeIndex = state.theme[detail.key] || 0;
    const modeIndex = Math.min(state.mode[detail.key] || 0, detail.modes.length - 1);
    const list = {}, usingIs = {}, viewingIs = {}, iconColor = {};
    STYLES.forEach((style) => {
      list[style.key] = { cls: 'pcard' + (style.key === state.viewing ? ' viewing' : ''), pressed: style.key === state.viewing, inUse: style.key === state.using,
        pick: () => this.setState({ viewing: style.key }) };
      usingIs[style.key] = style.key === state.using;
      viewingIs[style.key] = style.key === state.viewing;
      if (style.themes) iconColor[style.key] = style.themes[state.theme[style.key] || 0][1];
    });
    const usingTheme = state.theme[using.key] || 0, usingMode = state.mode[using.key] || 0;
    const summary = (using.modes.length === 1 ? '只有' + using.modes[0] : using.modes[usingMode]) + '・' + (using.themes ? using.themes[usingTheme][0] : '固定配色');
    const look = PREVIEW[detail.key];
    const palette = Object.assign({}, look.modes[modeIndex]);
    if (detail.key === 'Pixel' && modeIndex === 0) { palette.bg = look.lightBg[themeIndex]; palette.board = palette.bg; palette.fg = look.light[themeIndex]; palette.line = palette.fg; }
    if (detail.key === 'Blueprint') { if (modeIndex === 0) { palette.bg = look.darkBg[themeIndex]; palette.board = palette.bg; } else { palette.fg = look.lightFg[themeIndex]; palette.line = palette.fg; } }
    const accent = this.accent(detail.key, themeIndex, modeIndex);
    const cells = GIVEN.map((digit, index) => {
      if (index === 4) return { t: '7', cls: 'en', color: accent, bg: palette.sel };
      return { t: digit, cls: '', color: palette.fg, bg: 'transparent' };
    });
    const keys = ['1', '2', '7', '8', '9'].map((digit) => ({ t: digit, bg: digit === '7' ? accent : 'transparent', color: digit === '7' ? palette.bg : palette.fg }));
    return {
      rowCls: 'current', using: { name: using.name, summary: summary }, usingIs: usingIs, viewingIs: viewingIs, list: list, iconColor: iconColor,
      detail: { name: detail.name, mood: detail.mood, iconNote: ICON_NOTES[detail.key], inUse: detail.key === state.using,
        useLabel: detail.key === state.using ? '目前使用中' : '使用這個風格', use: () => this.setState({ using: detail.key }) },
      pv: { bg: palette.bg, fg: palette.fg, line: palette.line, board: palette.board, radius: look.radius, font: look.font,
        boardCls: 'pboard' + (look.small ? ' small' : '') + (look.italic ? ' italic' : ''), keysCls: 'pkeys' + (look.small ? ' small' : ''), cells: cells, keys: keys },
      hasTwoModes: detail.modes.length === 2, hasOneMode: detail.modes.length === 1, oneModeNote: '這個風格只有' + detail.modes[0],
      modes: detail.modes.map((label, index) => ({ label: label, cls: index === modeIndex ? 'on' : '', pressed: index === modeIndex,
        pick: () => { const mode = Object.assign({}, state.mode); mode[detail.key] = index; this.setState({ mode: mode }); } })),
      hasThemes: !!detail.themes, isFixed: !detail.themes,
      themes: (detail.themes || []).map((pair, index) => ({ label: pair[0], color: pair[1], cls: 'sw' + (index === themeIndex ? ' on' : ''), pressed: index === themeIndex,
        pick: () => { const theme = Object.assign({}, state.theme); theme[detail.key] = index; this.setState({ theme: theme }); } })),
      fixedColors: (detail.fixed || []).map((color) => ({ color: color }))
    };
  }
}
'''

def phone(step, title, body):
    return ('<div class="col"><span class="step"><b>' + step + '</b>' + title + '</span><div class="phone"><div class="scr">\n' + body + '\n</div></div></div>')


def build():
    body = '<div class="flow">\n' + '\n'.join([phone('1', '設定', SETTINGS), phone('2', '選擇風格', LIST), phone('3', '風格頁', DETAIL)]) + '\n</div>'
    data = json.dumps(P.STYLES, ensure_ascii=False)
    logic = LOGIC.replace('__STYLES__', data).replace('__PREVIEW__', json.dumps(PREVIEW, ensure_ascii=False))
    html = ('<!doctype html>\n<html lang="zh-Hant">\n<head>\n<meta charset="utf-8">\n<title>風格選擇 C 流程</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n'
            + '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600;700&family=Caveat:wght@700&family=Caveat+Brush&family=IBM+Plex+Mono&family=Outfit:wght@500;700&family=Press+Start+2P&family=Orbitron:wght@600&family=EB+Garamond:ital,wght@1,600&display=swap">\n'
            + '<style>' + CSS + '</style>\n</helmet>\n' + body + '\n</x-dc>\n'
            + '<script type="text/x-dc" data-dc-script data-props=\'{"$preview":{"width":1290,"height":924}}\'>\n' + logic + '</script>\n</body>\n</html>\n')
    out = os.path.join(HERE, 'out', 'project', 'PickerFlow.dc.html')
    open(out, 'w').write(html)
    source = html.split('<script type="text/x-dc"')[0]
    print(len(html), [(tag, source.count('<' + tag) - source.count('</' + tag + '>')) for tag in ['div', 'svg', 'sc-if', 'sc-for', 'button', 'span']])


build()
