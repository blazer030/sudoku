# App launcher icons, one design per style. Each is a 108×108 SVG whose colours come from the
# --ai-* custom properties, so a style that keeps themes or two modes recolours the same drawing.

PIXEL = '''<svg class="appicon" viewBox="0 0 108 108" role="img" aria-label="{label}">
<rect width="108" height="108" style="fill: var(--ai-bg)"/>
<g shape-rendering="crispEdges">
<rect x="22" y="22" width="64" height="64" style="fill: var(--ai-ink)"/>
<rect x="26" y="26" width="56" height="56" style="fill: var(--ai-bg)"/>
<rect x="44" y="26" width="4" height="56" style="fill: var(--ai-ink)"/><rect x="60" y="26" width="4" height="56" style="fill: var(--ai-ink)"/>
<rect x="26" y="44" width="56" height="4" style="fill: var(--ai-ink)"/><rect x="26" y="60" width="56" height="4" style="fill: var(--ai-ink)"/>
<rect x="30" y="30" width="10" height="10" style="fill: var(--ai-mid)"/>
<rect x="66" y="66" width="12" height="12" style="fill: var(--ai-mid)"/>
<rect x="48" y="48" width="12" height="12" style="fill: var(--ai-hot)"/>
<rect x="44" y="44" width="6" height="2" style="fill: var(--ai-hot)"/><rect x="44" y="44" width="2" height="6" style="fill: var(--ai-hot)"/>
<rect x="58" y="62" width="6" height="2" style="fill: var(--ai-hot)"/><rect x="62" y="58" width="2" height="6" style="fill: var(--ai-hot)"/>
<rect x="86" y="26" width="4" height="64" style="fill: var(--ai-mid)"/><rect x="26" y="86" width="64" height="4" style="fill: var(--ai-mid)"/>
</g>
</svg>'''

CYBER = '''<svg class="appicon" viewBox="0 0 108 108" role="img" aria-label="{label}">
<defs><linearGradient id="aiCyberEdge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00F0FF"/><stop offset="1" stop-color="#FF2BD6"/></linearGradient>
<filter id="aiCyberGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<rect width="108" height="108" fill="#07070D"/>
<path d="M0 78 L108 78" stroke="#FF2BD6" stroke-opacity=".25"/><path d="M0 86 L108 86 M0 96 L108 96 M20 108 L42 78 M54 108 L54 78 M88 108 L66 78" stroke="#FF2BD6" stroke-opacity=".18"/>
<path d="M32 22 H86 V70 L76 80 H22 V32 Z" fill="none" stroke="url(#aiCyberEdge)" stroke-width="2.4" filter="url(#aiCyberGlow)"/>
<path d="M40 30 V72 M68 30 V72 M30 44 H78 M30 58 H78" stroke="#00F0FF" stroke-opacity=".45" stroke-width="1.2"/>
<rect x="44" y="47" width="20" height="8" fill="#FF2BD6" filter="url(#aiCyberGlow)"/>
<path d="M44 47 h-4 v4 M64 55 h4 v-4" fill="none" stroke="#FCEE0A" stroke-width="2"/>
<rect x="31" y="31" width="6" height="6" fill="#00F0FF" filter="url(#aiCyberGlow)"/>
<rect x="71" y="61" width="6" height="6" fill="#00F0FF" filter="url(#aiCyberGlow)"/>
</svg>'''

INK = '''<svg class="appicon" viewBox="0 0 108 108" role="img" aria-label="{label}">
<defs><filter id="aiInkRough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></defs>
<rect width="108" height="108" fill="#F2ECDF"/>
<path d="M0 84 Q20 72 36 80 T70 76 T108 82 V108 H0 Z" fill="#1E1B16" opacity=".07"/>
<g filter="url(#aiInkRough)" fill="none" stroke="#1E1B16" stroke-linecap="round">
<path d="M63 22 C40 18 22 34 22 54 C22 74 38 88 57 87 C75 86 88 72 87 53 C86 41 79 31 70 27" stroke-width="7"/>
<path d="M44 38 V70 M64 38 V70 M38 46 H72 M38 62 H72" stroke-width="1.6" opacity=".55"/>
</g>
<rect x="69" y="68" width="22" height="22" rx="3" transform="rotate(-5 80 79)" fill="#B3261E"/>
<text x="80" y="84" transform="rotate(-5 80 79)" text-anchor="middle" font-family="Noto Serif TC, Songti TC, serif" font-weight="900" font-size="15" fill="#FFF8F0">獨</text>
</svg>'''

CHALK = '''<svg class="appicon" viewBox="0 0 108 108" role="img" aria-label="{label}">
<rect width="108" height="108" style="fill: var(--ai-frame)"/>
<rect x="8" y="8" width="92" height="92" rx="4" style="fill: var(--ai-bg)"/>
<g fill="none" stroke-linecap="round" style="stroke: var(--ai-ink); filter: var(--ai-filter)">
<path d="M44 24 Q43 54 45 84 M65 23 Q66 54 64 85 M24 44 Q54 42 84 45 M23 65 Q54 66 85 63" stroke-width="3.4"/>
</g>
<path d="M45 38 Q34 36 33 46 Q34 57 46 56 Q56 54 55 45 Q53 37 44 39" fill="none" stroke-width="3" stroke-linecap="round" style="stroke: var(--ai-hot); filter: var(--ai-filter)"/>
<text x="74" y="83" text-anchor="middle" font-family="Caveat Brush, Bradley Hand, cursive" font-size="22" style="fill: var(--ai-ink); filter: var(--ai-filter)">7</text>
<rect x="16" y="92" width="22" height="5" rx="2" style="fill: var(--ai-ink)"/><rect x="42" y="92" width="14" height="5" rx="2" style="fill: var(--ai-hot)"/>
</svg>'''

BLUEPRINT = '''<svg class="appicon" viewBox="0 0 108 108" role="img" aria-label="{label}">
<defs><pattern id="aiBpGrid" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M9 0 H0 V9" fill="none" stroke-width=".6" style="stroke: var(--ai-minor)"/></pattern></defs>
<rect width="108" height="108" style="fill: var(--ai-bg)"/>
<rect width="108" height="108" fill="url(#aiBpGrid)"/>
<g fill="none" style="stroke: var(--ai-ink)">
<rect x="30" y="34" width="48" height="48" stroke-width="2.2"/>
<path d="M46 34 V82 M62 34 V82 M30 50 H78 M30 66 H78" stroke-width="1"/>
<path d="M30 28 V20 M78 28 V20 M30 24 H78" stroke-width="1"/>
<path d="M84 34 H92 M84 82 H92 M88 34 V82" stroke-width="1"/>
</g>
<path d="M30 24 l5 -2 v4z M78 24 l-5 -2 v4z M88 34 l-2 5 h4z M88 82 l-2 -5 h4z" style="fill: var(--ai-ink)"/>
<rect x="49" y="53" width="10" height="10" fill="none" stroke-width="1.6" stroke-dasharray="3 2" style="stroke: var(--ai-hot)"/>
<path d="M58 54 L70 44 H82" fill="none" stroke-width="1.4" style="stroke: var(--ai-hot)"/>
<text x="54" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" letter-spacing="1" style="fill: var(--ai-ink)">9×9</text>
</svg>'''

AURORA = '''<svg class="appicon" viewBox="0 0 108 108" role="img" aria-label="{label}">
<defs>
<radialGradient id="aiAu1"><stop offset="0" style="stop-color: var(--ai-a1)"/><stop offset="1" style="stop-color: var(--ai-a1)" stop-opacity="0"/></radialGradient>
<radialGradient id="aiAu2"><stop offset="0" style="stop-color: var(--ai-a2)"/><stop offset="1" style="stop-color: var(--ai-a2)" stop-opacity="0"/></radialGradient>
<radialGradient id="aiAu3"><stop offset="0" style="stop-color: var(--ai-a3)"/><stop offset="1" style="stop-color: var(--ai-a3)" stop-opacity="0"/></radialGradient>
</defs>
<rect width="108" height="108" style="fill: var(--ai-bg)"/>
<circle cx="20" cy="18" r="56" fill="url(#aiAu1)"/>
<circle cx="96" cy="44" r="58" fill="url(#aiAu2)"/>
<circle cx="38" cy="104" r="54" fill="url(#aiAu3)"/>
<rect x="26" y="26" width="56" height="56" rx="16" style="fill: var(--ai-glass); stroke: var(--ai-edge)" stroke-width="1.2"/>
<g style="fill: var(--ai-dot)"><circle cx="41" cy="41" r="4.5"/><circle cx="67" cy="41" r="4.5"/><circle cx="41" cy="67" r="4.5"/><circle cx="67" cy="67" r="4.5"/></g>
<g style="fill: var(--ai-hot)"><circle cx="54" cy="41" r="4.5"/><circle cx="41" cy="54" r="4.5"/><circle cx="67" cy="54" r="4.5"/><circle cx="54" cy="67" r="4.5"/></g>
<circle cx="54" cy="54" r="6" fill="#FFFFFF"/>
</svg>'''

from pixelicon import PIXEL_ICON, PIXEL_DARK_STANDALONE
ICONS = {'Pixel': PIXEL_ICON, 'Cyber': CYBER, 'Ink': INK, 'Chalk': CHALK, 'Blueprint': BLUEPRINT, 'Aurora': AURORA}

# Each style maps the icon's --ai-* properties to its own palette, per mode and theme.
ICON_CSS = {
    'Pixel': '.art{--ai-bg:var(--s3);--ai-ink:var(--s0);--ai-mid:var(--s1);--ai-hot:var(--s0)}.m-light .appicon{--ai-mid:var(--s2)}.m-dark{--ai-bg:#000000;--ai-ink:#FCFCFC;--ai-mid:#1E1E3C;--ai-hot:var(--hi)}',
    'Cyber': '',
    'Ink': '',
    'Chalk': '.m-dark{--ai-frame:#8A5A34;--ai-bg:#2E4B3C;--ai-ink:#F4F1E8;--ai-hot:#F7C873;--ai-filter:url(#chalk)}.m-light{--ai-frame:#C9CDD3;--ai-bg:#FFFFFF;--ai-ink:#1F2328;--ai-hot:#1D5FC2;--ai-filter:none}',
    'Blueprint': '.art{--ai-bg:var(--bg);--ai-ink:var(--fg);--ai-minor:var(--major);--ai-hot:var(--acc)}',
    'Aurora': '.art{--ai-bg:var(--bg);--ai-a1:var(--a1);--ai-a2:var(--a2);--ai-a3:var(--a3);--ai-glass:var(--glass);--ai-edge:var(--glass-edge);--ai-dot:color-mix(in srgb,var(--fg) 30%,transparent);--ai-hot:var(--acc)}',
}

# The three styles the app already ships. Minimal keeps today's icon so existing home screens stay
# familiar; tactile and paper get drawings of their own.
def _minimal():
    tiles = []
    origins = [21.6, 45, 68.4]
    for row, y in enumerate(origins):
        for column, x in enumerate(origins):
            solid = (row + column) % 2 == 1
            tiles.append(f'<rect x="{x}" y="{y}" width="18" height="18" rx="5.4" style="fill: var(--ai-tile)"' + ('' if solid else ' fill-opacity=".25"') + '/>')
    return ('<svg class="appicon" viewBox="0 0 108 108" role="img" aria-label="{label}">\n<rect width="108" height="108" style="fill: var(--ai-bg)"/>\n'
            + '\n'.join(tiles) + '\n</svg>')

MINIMAL = _minimal()

def _tactile():
    out = ['<svg class="appicon" viewBox="0 0 108 108" role="img" aria-label="{label}">',
           '<rect width="108" height="108" style="fill: var(--ai-tray)"/>',
           '<rect x="15" y="15" width="78" height="78" rx="12" style="fill: var(--ai-well)"/>']
    origins = [21, 44, 67]
    for row, y in enumerate(origins):
        for column, x in enumerate(origins):
            if (row, column) == (1, 1):
                out.append(f'<rect x="{x}" y="{y + 3}" width="20" height="20" rx="5" style="fill: var(--ai-hotedge)"/>')
                out.append(f'<rect x="{x}" y="{y}" width="20" height="20" rx="5" style="fill: var(--ai-hot)"/>')
                out.append(f'<text x="{x + 10}" y="{y + 15.5}" text-anchor="middle" font-family="Outfit, Noto Sans TC, sans-serif" font-weight="700" font-size="14" style="fill: var(--ai-on)">5</text>')
            elif (row, column) == (2, 0):
                out.append(f'<rect x="{x}" y="{y + 3}" width="20" height="20" rx="5" style="fill: var(--ai-tile)"/>')
            else:
                out.append(f'<rect x="{x}" y="{y + 3}" width="20" height="20" rx="5" style="fill: var(--ai-edge)"/>')
                out.append(f'<rect x="{x}" y="{y}" width="20" height="20" rx="5" style="fill: var(--ai-tile)"/>')
    out.append('</svg>')
    return '\n'.join(out)

TACTILE = _tactile()

PAPER = '''<svg class="appicon" viewBox="0 0 108 108" role="img" aria-label="{label}">
<rect width="108" height="108" style="fill: var(--ai-paper)"/>
<g stroke-width="1.2" style="stroke: var(--ai-rule)"><path d="M0 22H108M0 34H108M0 46H108M0 58H108M0 70H108M0 82H108M0 94H108"/></g>
<path d="M24 0V108" stroke-width="1.6" style="stroke: var(--ai-margin)"/>
<g style="fill: var(--ai-hole)"><circle cx="11" cy="28" r="4"/><circle cx="11" cy="54" r="4"/><circle cx="11" cy="80" r="4"/></g>
<g fill="none" stroke-linecap="round" style="stroke: var(--ai-ink)">
<path d="M36 29 Q63 27.5 90 29.5 Q91.5 56 89.5 83.5 Q63 85 36.5 83 Q35 56 36 29Z" stroke-width="2.4"/>
<path d="M54.5 30 Q53.5 56 54.5 82.5 M72 29.5 Q73 56 71.5 83 M37 47.5 Q63 46.5 89.5 48 M36.5 65.5 Q63 66.5 90 65" stroke-width="1.4"/>
</g>
<text x="45.5" y="44" text-anchor="middle" font-family="Georgia, Noto Serif TC, serif" font-size="13" style="fill: var(--ai-ink)">3</text>
<text x="63" y="61.5" text-anchor="middle" font-family="Caveat, LXGW WenKai TC, cursive" font-weight="700" font-size="17" style="fill: var(--ai-ink)">7</text>
<path d="M63.5 50 Q55 50 55.5 57.5 Q56.5 64.5 64 64 Q71 63 70.5 56.5 Q69.5 50.5 62 51.5" fill="none" stroke-width="1.8" stroke-linecap="round" style="stroke: var(--ai-circle)"/>
<text x="80.5" y="79" text-anchor="middle" font-family="Caveat, LXGW WenKai TC, cursive" font-weight="700" font-size="15" style="fill: var(--ai-ink)">4</text>
</svg>'''

ICONS.update({'Minimal': MINIMAL, 'Tactile': TACTILE, 'Paper': PAPER})

# Static colours per style variant, for pages that show icons outside their own style.
VARIANTS = {
 'Minimal':[('淺色',{'--ai-bg':'#176037','--ai-tile':'#FFFFFF'}),('深色',{'--ai-bg':'#7AC192','--ai-tile':'#111110'})],
 'Tactile':[('淺色',{'--ai-tray':'#EBE7E0','--ai-well':'#DCD6CB','--ai-tile':'#FCFBF8','--ai-edge':'#C2BAAD','--ai-hot':'#1F5C3A','--ai-hotedge':'#123A24','--ai-on':'#FFFFFF'}),('深色',{'--ai-tray':'#1A1C1F','--ai-well':'#111214','--ai-tile':'#3B3F45','--ai-edge':'#000000','--ai-hot':'#9CDEB4','--ai-hotedge':'#5E9A75','--ai-on':'#1A1C1F'})],
 'Paper':[('只有淺色',{'--ai-paper':'#F4EDE0','--ai-rule':'#CFDCE4','--ai-margin':'#E9B9AF','--ai-hole':'#E1D6C2','--ai-ink':'#2B4A7A','--ai-circle':'#A8423A'})],
 'Pixel':[('淺色',{'--ai-s0':'#0F380F','--ai-s1':'#306230','--ai-s2':'#8BAC0F','--ai-s3':'#9BBC0F'}),('深色',{'--ai-hot':'#F8B800'})],
 'Cyber':[('只有深色',{})],
 'Ink':[('只有淺色',{})],
 'Chalk':[('黑板',{'--ai-frame':'#8A5A34','--ai-bg':'#2E4B3C','--ai-ink':'#F4F1E8','--ai-hot':'#F7C873','--ai-filter':'none'}),('白板',{'--ai-frame':'#C9CDD3','--ai-bg':'#FFFFFF','--ai-ink':'#1F2328','--ai-hot':'#1D5FC2','--ai-filter':'none'})],
 'Blueprint':[('藍曬圖',{'--ai-bg':'#123F78','--ai-ink':'#F2F7FF','--ai-minor':'rgba(255,255,255,.14)','--ai-hot':'#FFD166'}),('製圖紙',{'--ai-bg':'#FAFBFC','--ai-ink':'#0F3A73','--ai-minor':'#CFDCEC','--ai-hot':'#C0392B'})],
 'Aurora':[('夜空',{'--ai-bg':'#060914','--ai-a1':'#19E6A3','--ai-a2':'#7C4DFF','--ai-a3':'#1FB6FF','--ai-glass':'rgba(20,26,52,.55)','--ai-edge':'rgba(255,255,255,.12)','--ai-dot':'rgba(242,245,255,.3)','--ai-hot':'#A897FF'}),('晨光',{'--ai-bg':'#EEF0F7','--ai-a1':'#7FE7C9','--ai-a2':'#B7A4FF','--ai-a3':'#8CCBFF','--ai-glass':'rgba(255,255,255,.6)','--ai-edge':'rgba(255,255,255,.85)','--ai-dot':'rgba(21,26,45,.3)','--ai-hot':'#5B3FE0'})],
}
NAMES = {'Minimal':'極簡動態','Tactile':'實體方塊','Paper':'紙本筆記','Pixel':'8-bit 電玩','Cyber':'賽博龐克','Ink':'水墨和紙','Chalk':'黑板粉筆','Blueprint':'藍圖工程','Aurora':'極光玻璃'}

import re as _re
def static_icon(style, variant_index, suffix):
    label, values = VARIANTS[style][variant_index]
    svg = ICONS[style].replace('{label}', NAMES[style] + ' App 圖示（' + label + '）')
    if style == 'Pixel':
        drop = 'pv-dark' if variant_index == 0 else 'pv-light'
        svg = _re.sub(r'<g class="' + drop + r'">.*?</g>', '', svg, flags=_re.S)
        # Outside its own artboard the dark icon has no theme to read its shades from
        if variant_index == 1:
            svg = _re.sub(r'<g class="pv-dark">.*?</g>', lambda _: PIXEL_DARK_STANDALONE, svg, flags=_re.S)
    for ident in set(_re.findall(r'id="(\w+)"', svg)):
        svg = svg.replace('id="' + ident + '"', 'id="' + ident + suffix + '"').replace('url(#' + ident + ')', 'url(#' + ident + suffix + ')')
    style_attr = '; '.join(key + ': ' + value for key, value in values.items())
    return svg, style_attr
