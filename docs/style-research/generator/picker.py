# Three ways to pick one of nine styles on the Settings page, drawn in today's minimal look.
# A: a 3×3 grid of app icons inline · B: a sideways strip of larger cards · C: one row that opens
# a page of described cards.
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from icons import static_icon, NAMES

ORDER = ['Minimal', 'Tactile', 'Paper', 'Pixel', 'Cyber', 'Ink', 'Chalk', 'Blueprint', 'Aurora']
# The icon property each classic style recolours with its theme's primary.
THEMED_VAR = {'Minimal': '--ai-bg', 'Tactile': '--ai-hot', 'Paper': '--ai-ink'}

STYLES = [
    {'key': 'Minimal', 'group': '經典', 'mood': '乾淨俐落，動畫輕快', 'modes': ['淺色', '深色'], 'themes': [['綠', '#176037'], ['藍', '#2C5689'], ['紫', '#614887'], ['橘', '#7D4800'], ['粉紅', '#863C55'], ['青綠', '#0A5E5F']]},
    {'key': 'Tactile', 'group': '經典', 'mood': '像實體方塊，按下去會陷進去', 'modes': ['淺色', '深色'], 'themes': [['綠', '#1F5C3A'], ['藍', '#24508A'], ['紅褐', '#782F16'], ['灰藍', '#34506E']]},
    {'key': 'Paper', 'group': '特色', 'mood': '橫線筆記本和手寫數字', 'modes': ['淺色', '深色'], 'themes': [['藍墨', '#2B4A7A'], ['綠墨', '#235A3C'], ['紅墨', '#8E2533']]},
    {'key': 'Pixel', 'group': '特色', 'mood': '掌機綠螢幕，一切一格一格跳', 'modes': ['掌機', '紅白機'], 'themes': [['綠', '#8BAC0F'], ['灰藍', '#8B956D'], ['紅褐', '#D9A066'], ['紫', '#A894D6']]},
    {'key': 'Cyber', 'group': '特色', 'mood': '霓虹 HUD、切角外框和掃描線', 'modes': ['深色'], 'fixed': ['#07070D', '#0E0F1C', '#FF2BD6', '#00F0FF', '#FCEE0A']},
    {'key': 'Ink', 'group': '特色', 'mood': '筆刷格線、和紙和朱紅印章', 'modes': ['淺色'], 'fixed': ['#F2ECDF', '#1E1B16', '#5C554A', '#2C3E5C', '#B3261E']},
    {'key': 'Chalk', 'group': '特色', 'mood': '粉筆手寫，擦掉會留下抹痕', 'modes': ['黑板', '白板'], 'fixed': ['#2E4B3C', '#F4F1E8', '#F7C873', '#F6A5BC', '#A6D8F2']},
    {'key': 'Blueprint', 'group': '特色', 'mood': '藍曬圖紙、列欄標註和尺寸線', 'modes': ['藍曬圖', '製圖紙'], 'themes': [['藍', '#123F78'], ['青綠', '#0E4D5C'], ['灰藍', '#2B3A4E'], ['紅褐', '#5A3A22']]},
    {'key': 'Aurora', 'group': '特色', 'mood': '磨砂玻璃浮在流動的極光上', 'modes': ['夜空', '晨光'], 'themes': [['紫', '#7C5CFF'], ['青綠', '#14B8A6'], ['粉紅', '#EC4899'], ['橘', '#F59E0B']]},
]
for style in STYLES:
    style['name'] = NAMES[style['key']]
    modes = '只有' + style['modes'][0] if len(style['modes']) == 1 else '／'.join(style['modes'])
    style['caps'] = modes + '・' + (str(len(style['themes'])) + ' 色' if 'themes' in style else '固定配色')

ICON_BACK = '<svg class="ic" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>'
ICON_NEXT = '<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'
ICON_CHECK = '<svg class="ic" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
ICON_PALETTE = '<svg class="ic" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="16" cy="10" r="1.2"/><path d="M12 21c-1.5 0-2-1-2-2s1-2 2-2h1.5a3.5 3.5 0 0 0 3.5-3.5"/></svg>'
ICON_LANG = '<svg class="ic" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h9M8.5 3v2M6 5c.6 3 2.5 5.5 5 7M11 5c-.8 3.3-3 6-6 7.5"/><path d="M13 21l4-9 4 9M14.5 18h5"/></svg>'

CSS = r'''
body{margin:0}
*{box-sizing:border-box}
.frame{width:430px;padding:20px;background:#E8E6E1}
.phone{position:relative;width:390px;height:844px;border-radius:46px;overflow:hidden;box-shadow:0 0 0 7px #161618,0 30px 60px -18px rgba(0,0,0,.45)}
.scr{position:absolute;inset:0;display:flex;flex-direction:column;background:#F5F4F1;color:#1A1918;font-family:'Noto Sans TC',-apple-system,'PingFang TC',system-ui,sans-serif}
button{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}
.ic{flex:none;display:block}
.shead{display:grid;grid-template-columns:72px 1fr 72px;align-items:center;padding:52px 12px 10px;flex:none}
.back{display:flex;align-items:center;gap:2px;height:44px;border:0;background:transparent;cursor:pointer;font-size:16px;font-weight:500;padding:0 6px}
.stitle{text-align:center;font-size:18px;font-weight:600}
.sscroll{flex:1;overflow-y:auto;padding:4px 20px 32px;display:flex;flex-direction:column;gap:20px;scrollbar-width:none}
.gh{display:flex;align-items:center;gap:6px;margin:0 0 8px 2px;font-size:13px;font-weight:600;color:#5E5A55}
.gh .ic{color:#176037}
.card{background:#FFFFFF;border-radius:16px;padding:14px;box-shadow:0 1px 3px rgba(26,25,24,.08)}
.lab{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:0 0 10px;font-size:14px;font-weight:600}
.lab small{font-size:12px;font-weight:400;color:#5E5A55}
.mt{margin-top:18px}
.aiw{display:block;flex:none;overflow:hidden;border-radius:24%;box-shadow:0 1px 4px rgba(0,0,0,.18)}
.aiw svg{display:block;width:100%;height:100%}
.chk{position:absolute;top:6px;right:6px;width:20px;height:20px;border-radius:50%;display:none;align-items:center;justify-content:center;background:#176037;color:#FFFFFF}
.on > .chk{display:flex}
.grouplab{margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:.08em;color:#6B675F}
.sgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.scard{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 4px 10px;border:2px solid #E4E2DC;border-radius:14px;background:transparent;cursor:pointer}
.scard.on{border-color:#176037;background:#EEF7F1}
.scard .aiw{width:56px;height:56px}
.sname{font-size:12.5px;font-weight:500;line-height:1.2;text-align:center}
.rail{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -14px;padding:2px 14px 6px;scrollbar-width:none}
.rcard{position:relative;flex:none;width:132px;scroll-snap-align:start;display:flex;flex-direction:column;align-items:flex-start;gap:8px;padding:12px;border:2px solid #E4E2DC;border-radius:16px;background:transparent;cursor:pointer;text-align:left}
.rcard.on{border-color:#176037;background:#EEF7F1}
.rcard .aiw{width:72px;height:72px}
.rname{font-size:14px;font-weight:600}
.rcaps{font-size:11px;line-height:1.35;color:#5E5A55}
.dots{display:flex;justify-content:center;gap:5px;margin-top:8px}
.dots i{width:6px;height:6px;border-radius:3px;background:#D6D3CC}
.dots i.on{width:16px;background:#176037}
.current{display:flex;align-items:center;gap:12px;width:100%;padding:4px 0;border:0;background:transparent;cursor:pointer;text-align:left}
.current .aiw{width:52px;height:52px}
.ctext{flex:1;display:flex;flex-direction:column;gap:2px}
.ctext b{font-size:16px;font-weight:600}
.ctext small{font-size:12px;color:#5E5A55}
.current > .ic{color:#8A867E}
.pgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.pcard{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:14px;border:2px solid transparent;border-radius:16px;background:#FFFFFF;box-shadow:0 1px 3px rgba(26,25,24,.08);cursor:pointer;text-align:left}
.pcard.on{border-color:#176037}
.pcard .aiw{width:60px;height:60px;margin-bottom:4px}
.pname{font-size:15px;font-weight:600}
.pmood{font-size:12px;line-height:1.45;color:#5E5A55}
.pcaps{margin-top:2px;padding:2px 8px;border-radius:999px;background:#F0EEE9;font-size:11px;color:#3D3A34}
.swatches{display:flex;flex-wrap:wrap;gap:12px}
.sw{position:relative;width:40px;height:40px;border-radius:50%;border:0;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#FFFFFF}
.sw .ic{display:none}
.sw.on{box-shadow:0 0 0 3px #FFFFFF,0 0 0 5px #176037}
.sw.on .ic{display:block}
.fixed{display:flex;align-items:center;gap:12px;font-size:13px;line-height:1.45;color:#5E5A55}
.strip{display:flex;flex:none;border-radius:6px;overflow:hidden;box-shadow:0 0 0 1px #E4E2DC}
.strip i{display:block;width:14px;height:28px}
.segc{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:4px;padding:4px;border-radius:12px;background:#ECEAE5}
.segc button{height:44px;border:0;border-radius:9px;background:transparent;cursor:pointer;font-size:14px;color:#5E5A55}
.segc button.on{background:#FFFFFF;color:#1A1918;font-weight:600;box-shadow:0 1px 3px rgba(26,25,24,.12)}
'''


def icon(style_key, size_class=''):
    svg, values = static_icon(style_key, 0, 'P' + style_key)
    themed = THEMED_VAR.get(style_key)
    if themed:
        values = ';'.join(part for part in values.split('; ') if not part.startswith(themed + ':'))
        values = (values + '; ' if values else '') + themed + ': {{iconColor.' + style_key + '}}'
    return '<span class="aiw"' + (' style="' + values + '"' if values else '') + '>' + svg + '</span>'


def card(style, kind):
    key = style['key']
    head = f'<button type="button" class="{{{{cards.{key}.cls}}}}" aria-pressed="{{{{cards.{key}.pressed}}}}" onClick="{{{{cards.{key}.pick}}}}">'
    check = '<span class="chk" aria-hidden="true">' + ICON_CHECK + '</span>'
    if kind == 'grid':
        return head + icon(key) + '<span class="sname">' + style['name'] + '</span>' + check + '</button>'
    if kind == 'rail':
        return head + icon(key) + '<span class="rname">' + style['name'] + '</span><span class="rcaps">' + style['caps'] + '</span>' + check + '</button>'
    return head + icon(key) + '<span class="pname">' + style['name'] + '</span><span class="pmood">' + style['mood'] + '</span><span class="pcaps">' + style['caps'] + '</span>' + check + '</button>'


THEME_AND_MODE = '''<span class="lab mt">色彩主題</span>
<sc-if value="{{hasThemes}}" hint-placeholder-val="{{true}}"><div class="swatches"><sc-for list="{{themes}}" as="theme" hint-placeholder-count="6"><button type="button" class="{{theme.cls}}" aria-label="{{theme.label}}" aria-pressed="{{theme.pressed}}" style="background: {{theme.color}}" onClick="{{theme.pick}}">''' + ICON_CHECK + '''</button></sc-for></div></sc-if>
<sc-if value="{{isFixed}}" hint-placeholder-val="{{false}}"><div class="fixed"><span class="strip" aria-hidden="true"><sc-for list="{{fixedColors}}" as="chip" hint-placeholder-count="5"><i style="background: {{chip.color}}"></i></sc-for></span><span>這個風格的配色是固定的</span></div></sc-if>
<span class="lab mt">深淺色</span>
<sc-if value="{{hasTwoModes}}" hint-placeholder-val="{{true}}"><div class="segc" role="group" aria-label="深淺色"><sc-for list="{{modes}}" as="mode" hint-placeholder-count="2"><button type="button" class="{{mode.cls}}" aria-pressed="{{mode.pressed}}" onClick="{{mode.pick}}">{{mode.label}}</button></sc-for></div></sc-if>
<sc-if value="{{hasOneMode}}" hint-placeholder-val="{{false}}"><p class="fixed">{{oneModeNote}}</p></sc-if>'''

LANGUAGE = '''<section>
<h2 class="gh">''' + ICON_LANG + '''<span>語言</span></h2>
<div class="card"><div class="segc" role="group" aria-label="語言"><button type="button" class="on">跟隨系統</button><button type="button">English</button><button type="button">繁體中文</button></div></div>
</section>'''


def grouped(kind, wrapper):
    out = []
    for group in ['經典', '特色']:
        cards = ''.join(card(style, kind) for style in STYLES if style['group'] == group)
        out.append('<p class="grouplab">' + group + '</p>\n<div class="' + wrapper + '">' + cards + '</div>')
    return out


def settings_page(picker):
    return ('<div class="shead"><button type="button" class="back">' + ICON_BACK + '<span>返回</span></button><span class="stitle">設定</span><span></span></div>\n<div class="sscroll">\n<section>\n<h2 class="gh">' + ICON_PALETTE + '<span>外觀</span></h2>\n<div class="card">\n'
            + picker + '\n' + THEME_AND_MODE + '\n</div>\n</section>\n' + LANGUAGE + '\n</div>')


def option_a():
    # Two classic and seven featured styles would leave ragged rows, so A keeps one 3×3 grid, classic first.
    cards = ''.join(card(style, 'grid') for style in STYLES)
    picker = '<span class="lab">風格<small>{{current.caps}}</small></span>\n<div class="sgrid">' + cards + '</div>'
    return settings_page(picker)


def option_b():
    cards = ''.join(card(style, 'rail') for style in STYLES)
    picker = ('<span class="lab">風格<small>左右滑動看全部 9 種</small></span>\n<div class="rail">' + cards + '</div>\n'
              '<div class="dots" aria-hidden="true"><sc-for list="{{railDots}}" as="dot" hint-placeholder-count="9"><i class="{{dot.cls}}"></i></sc-for></div>')
    return settings_page(picker)


def option_c():
    row = ('<span class="lab">風格</span>\n<button type="button" class="current" onClick="{{openPicker}}">'
           + ''.join('<sc-if value="{{showing.' + style['key'] + '}}" hint-placeholder-val="{{' + ('true' if style['key'] == 'Minimal' else 'false') + '}}">' + icon(style['key']) + '</sc-if>' for style in STYLES)
           + '<span class="ctext"><b>{{current.name}}</b><small>{{current.caps}}</small></span>' + ICON_NEXT + '</button>')
    settings = settings_page(row)
    parts = grouped('page', 'pgrid')
    picker_page = ('<div class="shead"><button type="button" class="back" onClick="{{closePicker}}">' + ICON_BACK + '<span>返回</span></button><span class="stitle">選擇風格</span><span></span></div>\n<div class="sscroll">\n'
                   + '\n'.join(parts) + '\n</div>')
    return ('<sc-if value="{{onSettings}}" hint-placeholder-val="{{true}}">' + settings + '</sc-if>\n'
            + '<sc-if value="{{onPicker}}" hint-placeholder-val="{{false}}">' + picker_page + '</sc-if>')


LOGIC = r'''
const STYLES = __STYLES__;
const CARD_CLASS = '__CARD__';
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { style: 'Pixel', theme: { }, mode: { }, page: 'settings' };
  }
  renderVals() {
    const state = this.state;
    const current = STYLES.filter((style) => style.key === state.style)[0];
    const themeIndex = state.theme[current.key] || 0;
    const modeIndex = state.mode[current.key] || 0;
    const cards = {}, iconColor = {}, showing = {};
    STYLES.forEach((style) => {
      const selected = style.key === state.style;
      cards[style.key] = { cls: CARD_CLASS + (selected ? ' on' : ''), pressed: selected, pick: () => this.setState({ style: style.key }) };
      if (style.themes) iconColor[style.key] = style.themes[state.theme[style.key] || 0][1];
      showing[style.key] = selected;
    });
    const position = STYLES.indexOf(current);
    return {
      cards: cards, iconColor: iconColor, showing: showing,
      current: { name: current.name, caps: current.caps },
      hasThemes: !!current.themes, isFixed: !current.themes,
      themes: (current.themes || []).map((pair, index) => ({ label: pair[0], color: pair[1], cls: 'sw' + (index === themeIndex ? ' on' : ''), pressed: index === themeIndex,
        pick: () => { const theme = Object.assign({}, state.theme); theme[current.key] = index; this.setState({ theme: theme }); } })),
      fixedColors: (current.fixed || []).map((color) => ({ color: color })),
      hasTwoModes: current.modes.length === 2, hasOneMode: current.modes.length === 1,
      oneModeNote: '這個風格只有' + current.modes[0],
      modes: current.modes.map((label, index) => ({ label: label, cls: index === modeIndex ? 'on' : '', pressed: index === modeIndex,
        pick: () => { const mode = Object.assign({}, state.mode); mode[current.key] = index; this.setState({ mode: mode }); } })),
      railDots: STYLES.map((style, index) => ({ cls: index === position ? 'on' : '' })),
      onSettings: state.page === 'settings', onPicker: state.page === 'picker',
      openPicker: () => this.setState({ page: 'picker' }), closePicker: () => this.setState({ page: 'settings' })
    };
  }
}
'''


def page(title, body, card_class):
    data = json.dumps([{key: style[key] for key in style} for style in STYLES], ensure_ascii=False)
    logic = LOGIC.replace('__STYLES__', data).replace('__CARD__', card_class)
    return ('<!doctype html>\n<html lang="zh-Hant">\n<head>\n<meta charset="utf-8">\n<title>' + title + '</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n'
            + '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600;700&family=Caveat:wght@700&family=Caveat+Brush&family=IBM+Plex+Mono&family=Outfit:wght@700&display=swap">\n'
            + '<style>' + CSS + '</style>\n</helmet>\n<div class="frame">\n<div class="phone">\n<div class="scr">\n' + body + '\n</div>\n</div>\n</div>\n</x-dc>\n'
            + '<script type="text/x-dc" data-dc-script data-props=\'{"$preview":{"width":430,"height":884}}\'>\n' + logic + '</script>\n</body>\n</html>\n')


OUT = os.path.join(HERE, 'out', 'project')
os.makedirs(OUT, exist_ok=True)
for name, title, body, card_class in [('PickerA', '風格選擇 A', option_a(), 'scard'), ('PickerB', '風格選擇 B', option_b(), 'rcard'), ('PickerC', '風格選擇 C', option_c(), 'pcard')]:
    html = page(title, body, card_class)
    open(os.path.join(OUT, name + '.dc.html'), 'w').write(html)
    source = html.split('<script type="text/x-dc"')[0]
    print(name, len(html), [(tag, source.count('<' + tag) - source.count('</' + tag + '>')) for tag in ['div', 'svg', 'sc-if', 'sc-for', 'button', 'span']])
