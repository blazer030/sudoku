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
.otile{display:flex;align-items:center;gap:12px;width:100%;margin-top:20px;padding:12px;border:2px solid #E4E2DC;border-radius:16px;background:#FFFFFF;color:#1A1918;cursor:pointer;text-align:left;transition:background-color .2s,border-color .2s}
.otile > .ic{color:#176037}
.otile .ttext{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}
.otile .ttext b{font-size:14px;font-weight:600}
.otile .ttext small{font-size:12px;color:#5E5A55}
.omark{flex:none;width:20px;height:20px;border-radius:50%;border:2px solid #E4E2DC;display:flex;align-items:center;justify-content:center}
.omark .ic{display:none}
.otile.on{background:#176037;border-color:#176037;color:#FFFFFF}
.otile.on > .ic,.otile.on .ttext small{color:#FFFFFF}
.otile.on .omark{border:0;background:#FFFFFF;color:#176037}
.otile.on .omark .ic{display:block}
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
              '<span class="lab">風格<small>{{current.caps}}</small></span>\n' + GRID + '\n' + P.THEME_AND_MODE + '\n'
              '<button type="button" class="{{iconToggle.cls}}" aria-pressed="{{iconToggle.on}}" onClick="{{iconToggle.flip}}"><svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></svg><span class="ttext"><b>App 圖示配合主題</b><small>離開 App 後圖示才會更新</small></span><span class="omark" aria-hidden="true">' + P.ICON_CHECK + '</span></button>\n'
              '</div>\n</div>')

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
      iconToggle: { on: state.iconFollows, cls: 'otile' + (state.iconFollows ? ' on' : ''), flip: () => this.setState({ iconFollows: !state.iconFollows }) }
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
