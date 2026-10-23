# The chosen direction: Settings keeps one 外觀 row; its page holds the 3×3 style grid, colour theme,
# light/dark and the app-icon switch, and every tap applies at once — no preview page, no apply button.
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import picker as P
from icons import static_icon

CSS = P.CSS.replace('.frame{width:430px;padding:20px;background:#E8E6E1}', '') + r'''
.flow{display:flex;gap:40px;width:860px;padding:20px;background:#E8E6E1}
.col{display:flex;flex-direction:column;gap:12px}
.step{display:flex;align-items:center;gap:8px;height:28px;font:600 14px/1 'Noto Sans TC',sans-serif;color:#3D3A34}
.step b{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:#1F1E1B;color:#FFFFFF;font-size:12px}
.toggle{display:flex;align-items:center;gap:12px;width:100%;padding:0;border:0;background:transparent;cursor:pointer;text-align:left}
.toggle .aiw{width:44px;height:44px}
.ttext{flex:1;display:flex;flex-direction:column;gap:2px}
.ttext b{font-size:14px;font-weight:600}
.ttext small{font-size:12px;line-height:1.4;color:#5E5A55}
.switch{position:relative;flex:none;width:46px;height:28px;border-radius:14px;background:#D6D3CC;transition:background .2s}
.switch::after{content:'';position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#FFFFFF;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .2s}
.toggle.on .switch{background:#176037}
.toggle.on .switch::after{transform:translateX(18px)}
.iconoff{opacity:.35;filter:grayscale(1)}
'''


def icon_for(style_key, suffix):
    svg, values = static_icon(style_key, 0, suffix + style_key)
    themed = P.THEMED_VAR.get(style_key)
    if themed:
        values = ';'.join(part for part in values.split('; ') if not part.startswith(themed + ':'))
        values = (values + '; ' if values else '') + themed + ': {{iconColor.' + style_key + '}}'
    return '<span class="aiw"' + (' style="' + values + '"' if values else '') + '>' + svg + '</span>'


def switch(flag_root, suffix):
    return ''.join('<sc-if value="{{' + flag_root + '.' + s['key'] + '}}" hint-placeholder-val="{{' + ('true' if s['key'] == 'Pixel' else 'false') + '}}">' + icon_for(s['key'], suffix) + '</sc-if>' for s in P.STYLES)


SETTINGS = ('<div class="shead"><button type="button" class="back">' + P.ICON_BACK + '<span>返回</span></button><span class="stitle">設定</span><span></span></div>\n<div class="sscroll">\n<section>\n<h2 class="gh">' + P.ICON_PALETTE + '<span>外觀</span></h2>\n<div class="card">\n'
            '<button type="button" class="current">' + switch('usingIs', 'R')
            + '<span class="ctext"><b>{{using.name}}</b><small>{{using.summary}}</small></span>' + P.ICON_NEXT + '</button>\n'
            '</div>\n</section>\n' + P.LANGUAGE + '\n</div>')

GRID = '<div class="sgrid">' + ''.join(P.card(style, 'grid') for style in P.STYLES) + '</div>'

APPEARANCE = ('<div class="shead"><button type="button" class="back">' + P.ICON_BACK + '<span>返回</span></button><span class="stitle">外觀</span><span></span></div>\n<div class="sscroll">\n<div class="card">\n'
              '<span class="lab">風格<small>{{current.caps}}</small></span>\n' + GRID + '\n' + P.THEME_AND_MODE + '\n</div>\n'
              '<div class="card"><button type="button" class="{{iconToggle.cls}}" aria-pressed="{{iconToggle.on}}" onClick="{{iconToggle.flip}}"><span class="{{iconToggle.iconCls}}">' + switch('usingIs', 'T')
              + '</span><span class="ttext"><b>App 圖示配合風格</b><small>{{iconToggle.note}}</small></span><span class="switch" aria-hidden="true"></span></button></div>\n'
              '</div>')

LOGIC = r'''
const STYLES = __STYLES__;
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { style: 'Pixel', theme: {}, mode: {}, iconFollows: true };
  }
  renderVals() {
    const state = this.state;
    const current = STYLES.filter((style) => style.key === state.style)[0];
    const themeIndex = state.theme[current.key] || 0;
    const modeIndex = Math.min(state.mode[current.key] || 0, current.modes.length - 1);
    const cards = {}, usingIs = {}, iconColor = {};
    STYLES.forEach((style) => {
      const selected = style.key === state.style;
      cards[style.key] = { cls: 'scard' + (selected ? ' on' : ''), pressed: selected, pick: () => this.setState({ style: style.key }) };
      usingIs[style.key] = selected;
      if (style.themes) iconColor[style.key] = style.themes[state.theme[style.key] || 0][1];
    });
    const summary = (current.modes.length === 1 ? '只有' + current.modes[0] : current.modes[modeIndex]) + '・' + (current.themes ? current.themes[themeIndex][0] : '固定配色');
    return {
      cards: cards, usingIs: usingIs, iconColor: iconColor,
      using: { name: current.name, summary: summary },
      current: { caps: current.caps },
      hasThemes: !!current.themes, isFixed: !current.themes,
      themes: (current.themes || []).map((pair, index) => ({ label: pair[0], color: pair[1], cls: 'sw' + (index === themeIndex ? ' on' : ''), pressed: index === themeIndex,
        pick: () => { const theme = Object.assign({}, state.theme); theme[current.key] = index; this.setState({ theme: theme }); } })),
      fixedColors: (current.fixed || []).map((color) => ({ color: color })),
      hasTwoModes: current.modes.length === 2, hasOneMode: current.modes.length === 1,
      oneModeNote: '這個風格只有' + current.modes[0],
      modes: current.modes.map((label, index) => ({ label: label, cls: index === modeIndex ? 'on' : '', pressed: index === modeIndex,
        pick: () => { const mode = Object.assign({}, state.mode); mode[current.key] = index; this.setState({ mode: mode }); } })),
      iconToggle: { on: state.iconFollows, cls: 'toggle' + (state.iconFollows ? ' on' : ''), iconCls: state.iconFollows ? '' : 'iconoff',
        note: state.iconFollows ? '桌面圖示會換成這個風格的；離開 App 後才更新' : '桌面圖示維持原本的極簡動態',
        flip: () => this.setState({ iconFollows: !state.iconFollows }) }
    };
  }
}
'''


def phone(step, title, body):
    return ('<div class="col"><span class="step"><b>' + step + '</b>' + title + '</span><div class="phone"><div class="scr">\n' + body + '\n</div></div></div>')


def build():
    body = '<div class="flow">\n' + '\n'.join([phone('1', '設定', SETTINGS), phone('2', '外觀', APPEARANCE)]) + '\n</div>'
    logic = LOGIC.replace('__STYLES__', json.dumps(P.STYLES, ensure_ascii=False))
    html = ('<!doctype html>\n<html lang="zh-Hant">\n<head>\n<meta charset="utf-8">\n<title>外觀頁</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n'
            + '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600;700&family=Caveat:wght@700&family=Caveat+Brush&family=IBM+Plex+Mono&family=Outfit:wght@700&display=swap">\n'
            + '<style>' + CSS + '</style>\n</helmet>\n' + body + '\n</x-dc>\n'
            + '<script type="text/x-dc" data-dc-script data-props=\'{"$preview":{"width":860,"height":924}}\'>\n' + logic + '</script>\n</body>\n</html>\n')
    open(os.path.join(HERE, 'out', 'project', 'PickerFlow.dc.html'), 'w').write(html)
    source = html.split('<script type="text/x-dc"')[0]
    print(len(html), [(tag, source.count('<' + tag) - source.count('</' + tag + '>')) for tag in ['div', 'svg', 'sc-if', 'sc-for', 'button', 'span']])


build()
