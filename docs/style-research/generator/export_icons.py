# Writes a style's icons out for the app: python3 export_icons.py <style id> <path to src/style/styles/<id>/icons.ts>
# The drawings stay as the IconsAll board shows them; here they lose the board's scaffolding (fixed colours and ids
# shared across the page) and the hand-drawn lines lose the points they don't need. Once in the app, its file is the
# source: this runs once per style and isn't kept in step.
import gzip
import json
import math
import re
import sys

import iconset as drawn
from iconinventory import GROUPS

NAMES = [name for _, icons in GROUPS for name, _ in icons]
TOLERANCE = {'paper': 0.05, 'chalkboard': 0.05, 'ink': 0.04}
COLUMN = {'minimal': '極簡', 'tactile': '實體方塊', 'paper': '紙本筆記', 'pixel': '8-bit', 'cyber': '賽博龐克', 'ink': '水墨',
          'chalkboard': '黑板', 'blueprint': '藍圖', 'aurora': '極光'}

AURORA_DEFS = (
    '<defs>'
    '<linearGradient id="{id}-line" gradientUnits="userSpaceOnUse" x1="2" y1="3" x2="22" y2="21">'
    '<stop stop-color="currentColor" style="stop-color:var(--aurora-icon-start)"/>'
    '<stop offset=".55" stop-color="currentColor" style="stop-color:var(--aurora-icon-middle)"/>'
    '<stop offset="1" stop-color="currentColor" style="stop-color:var(--aurora-icon-end)"/>'
    '</linearGradient>'
    '<linearGradient id="{id}-glass" gradientUnits="userSpaceOnUse" x1="2" y1="3" x2="22" y2="21">'
    '<stop stop-color="currentColor" stop-opacity=".22" style="stop-color:var(--aurora-icon-start)"/>'
    '<stop offset="1" stop-color="currentColor" stop-opacity=".22" style="stop-color:var(--aurora-icon-end)"/>'
    '</linearGradient>'
    '</defs>')

CYBER_DEFS = (
    '<defs>'
    '<linearGradient id="{id}-line" gradientUnits="userSpaceOnUse" x1="3" y1="3" x2="21" y2="21">'
    '<stop offset=".3" stop-color="currentColor" style="stop-color:var(--cyber-icon-start)"/>'
    '<stop offset=".7" stop-color="currentColor" style="stop-color:var(--cyber-icon-end)"/>'
    '</linearGradient>'
    '</defs>')

PIXEL_SNAP = '''// Dots stay square only at whole multiples of the 8×8 grid
const snapSize = (size: number): number => (size <= 18 ? 16 : Math.ceil(size / 8) * 8);

'''


def rounded(value):
    text = f'{value:.1f}'.rstrip('0').rstrip('.')
    return '0' if text in ('-0', '') else text


def douglas_peucker(points, tolerance):
    if len(points) < 3:
        return points
    start, end = points[0], points[-1]
    length = math.dist(start, end) or 1e-9
    worst_distance, worst = 0, 0
    for position in range(1, len(points) - 1):
        x, y = points[position]
        distance = abs((end[0] - start[0]) * (start[1] - y) - (start[0] - x) * (end[1] - start[1])) / length
        if distance > worst_distance:
            worst_distance, worst = distance, position
    if worst_distance <= tolerance:
        return [start, end]
    return douglas_peucker(points[:worst + 1], tolerance)[:-1] + douglas_peucker(points[worst:], tolerance)


def simplified(path, tolerance):
    if not re.fullmatch(r'M[-\d. ]+(?:L[-\d. ]+)*Z?', path):
        return path
    closed = path.endswith('Z')
    points = [tuple(map(float, pair.split())) for pair in re.split(r'[ML]', path.rstrip('Z')) if pair]
    if closed:
        # A closed shape needs two anchors, or it collapses to the chord between its ends
        middle = len(points) // 2
        kept = douglas_peucker(points[:middle + 1], tolerance)[:-1] + douglas_peucker(points[middle:], tolerance)
    else:
        kept = douglas_peucker(points, tolerance)
    head = f'M{rounded(kept[0][0])} {rounded(kept[0][1])}'
    return head + ''.join(f'L{rounded(x)} {rounded(y)}' for x, y in kept[1:]) + ('Z' if closed else '')


def adapted(style, body):
    if style in TOLERANCE:
        body = re.sub(r' d="([^"]+)"', lambda match: f' d="{simplified(match.group(1), TOLERANCE[style])}"', body)
    if style == 'tactile':
        body = re.sub(r'tactile-[a-z]+', '{id}', body).replace(' id="band"', '')
    if style == 'cyber':
        body = body.replace('url(#cyber-line)', 'url(#{id}-line)')
    if style == 'chalkboard':
        # The skin breaks the line, on the blackboard only
        body = re.sub(r' stroke-dasharray="[^"]*"', ' class="chalk-line"', body)
        body = body.replace('stroke-width=".65" opacity=".4"', 'class="chalk-dust" stroke-width=".65" opacity=".4"')
    if style == 'blueprint':
        body = body.replace('stroke-width=".6" stroke-dasharray', 'class="blueprint-mark" stroke-width=".6" stroke-dasharray')
    if style == 'aurora':
        body = body.replace('url(#aurora-line)', 'url(#{id}-line)').replace('url(#aurora-glass)', 'url(#{id}-glass)')
    return body


def literal(value):
    return json.dumps(value, ensure_ascii=False)


def main(style, path):
    draw = next(column[2] for column in drawn.STYLES if column[0] == COLUMN[style])
    drawings = {}
    for name in NAMES:
        icon = draw(name)
        drawings[name] = adapted(style, icon[icon.index('>') + 1:icon.rindex('</svg>')])
    if style == 'pixel':
        head = '    viewBox: "0 0 8 8",\n    svgAttributes: { fill: "currentColor", "shape-rendering": "crispEdges" },\n    snapSize,\n'
    else:
        head = '    viewBox: "0 0 24 24",\n    svgAttributes: { fill: "none" },\n'
    if style == 'aurora':
        head += f'    defs: {literal(AURORA_DEFS)},\n'
    if style == 'cyber':
        head += f'    defs: {literal(CYBER_DEFS)},\n'
    entries = ''.join(f'        {name}: {literal(drawings[name])},\n' for name in NAMES)
    source = ('import type { IconSet } from "@/style/iconSet";\n\n' + (PIXEL_SNAP if style == 'pixel' else '')
              + f'export const {style}Icons: IconSet = {{\n{head}    drawings: {{\n{entries}    }},\n}};\n')
    open(path, 'w').write(source)
    print(style, f'{len(source) / 1024:.1f}KB, gzip {len(gzip.compress(source.encode())) / 1024:.1f}KB')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
