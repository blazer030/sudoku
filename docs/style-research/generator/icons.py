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

ICONS = {'Pixel': PIXEL, 'Cyber': CYBER, 'Ink': INK, 'Chalk': CHALK, 'Blueprint': BLUEPRINT, 'Aurora': AURORA}

# Each style maps the icon's --ai-* properties to its own palette, per mode and theme.
ICON_CSS = {
    'Pixel': '.art{--ai-bg:var(--s3);--ai-ink:var(--s0);--ai-mid:var(--s1);--ai-hot:var(--s0)}.m-light .appicon{--ai-mid:var(--s2)}.m-dark{--ai-bg:#000000;--ai-ink:#FCFCFC;--ai-mid:#1E1E3C;--ai-hot:var(--hi)}',
    'Cyber': '',
    'Ink': '',
    'Chalk': '.m-dark{--ai-frame:#8A5A34;--ai-bg:#2E4B3C;--ai-ink:#F4F1E8;--ai-hot:#F7C873;--ai-filter:url(#chalk)}.m-light{--ai-frame:#C9CDD3;--ai-bg:#FFFFFF;--ai-ink:#1F2328;--ai-hot:#1D5FC2;--ai-filter:none}',
    'Blueprint': '.art{--ai-bg:var(--bg);--ai-ink:var(--fg);--ai-minor:var(--major);--ai-hot:var(--acc)}',
    'Aurora': '.art{--ai-bg:var(--bg);--ai-a1:var(--a1);--ai-a2:var(--a2);--ai-a3:var(--a3);--ai-glass:var(--glass);--ai-edge:var(--glass-edge);--ai-dot:color-mix(in srgb,var(--fg) 30%,transparent);--ai-hot:var(--acc)}',
}
