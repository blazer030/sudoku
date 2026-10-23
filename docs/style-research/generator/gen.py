import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from glyphs import extra_icons
from sharedcss import SHARED
from skins import CONFIG, CELEBRATE, ADDON
from icons import ICONS, ICON_CSS
import markup as M

SRC = os.path.join(HERE, 'round1') + '/'
OUT = os.path.join(HERE, 'out', 'project')
os.makedirs(OUT, exist_ok=True)
parts = json.load(open(os.path.join(HERE, 'parts.json')))
solve = json.load(open(os.path.join(HERE, 'solveorder.json')))
pixel_source = open(SRC + 'Pixel.dc.html').read()
start = pixel_source.index('<div class="styles">')
STYLES_BLOCK = pixel_source[start:pixel_source.index('</div>', start) + 6]

HEIGHT = 1040
ICON_CSS['Pixel'] = '.art{--ai-s0:var(--s0);--ai-s1:var(--s1);--ai-s2:var(--s2);--ai-s3:var(--s3);--ai-hot:var(--hi)}.m-light .appicon .pv-dark,.m-dark .appicon .pv-light{display:none}'


def build(name):
    part = parts[name]
    config = CONFIG[name]
    icons = dict(part['icons'])
    icons.update(extra_icons(name == 'Pixel'))

    def icon_sub(match):
        token = match.group(1)
        icon_name, _, extra_class = token.partition('|')
        svg = icons[icon_name]
        if extra_class:
            svg = svg.replace('class="ic"', 'class="ic ' + extra_class + '"', 1)
        return svg

    board = ('<div class="boardwrap">' + part['boardPre'] + '\n<div class="board">\n' + part['cellLoop'] + '\n' + part['boardPost'])
    board = board.replace('{{cells}}', '{{boardCells}}')
    if name == 'Cyber':
        board = board.replace('class="hudtag br"', 'class="hudtag br {{callout.side}}"')

    # A style with nothing to choose leaves the section out, like the app's 外觀 page
    two_modes = len(config['modes']) == 2
    if two_modes:
        modes = M.MODE_SEG
        color_mode = '<span class="lab mt">深淺色</span>\n<div class="segc two" role="group" aria-label="深淺色"><sc-for list="{{colorModeOptions}}" as="mode" hint-placeholder-count="2"><button type="button" class="{{mode.cls}}" onClick="{{mode.pick}}">{{mode.label}}</button></sc-for></div>\n'
    else:
        dot = config['strip'][0]
        modes = M.MODE_FIXED.replace('@@DOT@@', dot).replace('@@LABEL@@', config['fixedNote'].split('：')[0])
        color_mode = ''
    themes = '<span class="lab mt">色彩主題</span>\n<div class="swatches">\n' + part['swatches'] + '\n</div>\n' if config['themes'] else ''

    settings = (M.SETTINGS.replace('@@STYLES@@', STYLES_BLOCK).replace('@@THEMES@@', themes)
                .replace('@@COLORMODE@@', color_mode).replace('@@APPICON@@', ICONS[name].replace('{label}', config['name'] + ' App 圖示'))
                .replace('@@STYLENAME@@', config['name']).replace('@@ICONNOTE@@', config['iconNote']))
    home = M.HOME.replace('@@HOMEDECOR@@', part['homeDecor']).replace('@@MARK@@', part['mark'])
    screens = '\n\n'.join([home, M.GAME, M.STATS, M.REVIEW, M.WALK, settings, M.CHANGELOG])
    screens = screens.replace('@@BOARD@@', board)
    dialogs = M.DIALOGS.replace('@@CELEBRATE@@', CELEBRATE[name])
    toolbar = M.TOOLBAR.replace('@@MODES@@', modes).replace('@@TIP@@', config['tip'])

    body = ('<div class="{{rootCls}}" style="width: 430px; height: ' + str(HEIGHT) + 'px; padding: 20px; display: flex; flex-direction: column; gap: 16px; background: #E8E6E1; font-family: -apple-system, \'PingFang TC\', \'Noto Sans TC\', system-ui, sans-serif">\n'
            + toolbar + '\n<div class="phone">\n<div class="scr">\n' + part['bgfx'] + '\n\n' + screens + '\n\n' + dialogs + '\n'
            + part['overlay'] + '\n</div>\n</div>\n</div>')
    body = re.sub(r'@@([a-z|\-]+)@@', icon_sub, body)
    leftover = re.findall(r'@@[^@]*@@', body)
    assert not leftover, leftover

    style_css = part['css']
    if name == 'Pixel':
        # The cartridge palettes are gone: the classic green and NES colours are the only ones
        style_css = re.sub(r'\.m-(?:light|dark)\.t[1-3]\{[^}]*\}\n', '', style_css)
    css = '\n' + part['base'] + '\n\n' + SHARED.strip() + '\n\n' + style_css + '\n\n' + ADDON[name].strip() + '\n' + ICON_CSS[name] + '\n'
    style_json = json.dumps({'key': config['key'], 'name': config['name'], 'modes': config['modes'], 'defaultMode': config['defaultMode']}, ensure_ascii=False)
    logic = open(os.path.join(HERE, 'logic.js')).read().replace('__SOLVE_ORDER__', json.dumps(solve)).replace('__STYLE__', style_json)
    if name == 'Pixel':
        logic = re.sub(r'    const themeClasses = \{\}, themePressed = \{\}, pickTheme = \{\};\n    \[0, 1, 2, 3\]\.forEach[^\n]*\n', '', logic)
        logic = logic.replace('      themeClasses: themeClasses, themePressed: themePressed, pickTheme: pickTheme,\n', '')
    html = ('<!doctype html>\n<html lang="zh-Hant">\n<head>\n<meta charset="utf-8">\n<title>' + config['name'] + '</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n'
            + part['links'] + '\n<style>\n' + css + '</style>\n</helmet>\n' + body + '\n</x-dc>\n'
            + '<script type="text/x-dc" data-dc-script data-props=\'{"$preview":{"width":430,"height":' + str(HEIGHT) + '}}\'>\n' + logic + '\n</script>\n</body>\n</html>\n')
    open(os.path.join(OUT, name + '.dc.html'), 'w').write(html)
    return len(html)


for style in ['Pixel', 'Cyber', 'Ink', 'Chalk', 'Blueprint', 'Aurora']:
    print(style, build(style))
