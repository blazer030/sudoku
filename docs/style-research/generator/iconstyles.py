# A direction check before the full icon set: eight common icons drawn in each style's own hand, as static
# paths in currentColor (plus each style's fixed second colour), so they can reach the app with no live filters.
# Run: python3 iconstyles.py, then copy out/project/IconsDirection.dc.html into project/.
import json
import math
import os
import random
import re

from glyphs import PIXEL_ROWS, pixel_icon

HERE = os.path.dirname(os.path.abspath(__file__))
LUCIDE = json.load(open(os.path.join(HERE, 'lucide_icons.json')))
PARTS = json.load(open(os.path.join(HERE, 'parts.json')))
WIDTH = 1280
HEIGHT = 1454


# ---------- Strokes: a centre line, sampled so a hand can wobble it or a brush can swell along it ----------

def stroke(points, smooth=False, closed=False, weight=1.0):
    return {'points': points, 'smooth': smooth, 'closed': closed, 'weight': weight}


def dot(x, y, radius=1.15):
    return {'dot': True, 'x': x, 'y': y, 'radius': radius}


def dot_mark(item):
    return f'<circle cx="{number(item["x"])}" cy="{number(item["y"])}" r="{number(item["radius"])}" fill="currentColor" stroke="none"/>'


def catmull_rom(points, closed):
    pts = list(points)
    if closed:
        pts = [pts[-1]] + pts + [pts[0], pts[1]]
    else:
        pts = [pts[0]] + pts + [pts[-1]]
    out = []
    for index in range(len(pts) - 3):
        p0, p1, p2, p3 = pts[index:index + 4]
        for step in range(10):
            t = step / 10
            t2, t3 = t * t, t * t * t
            out.append(tuple(0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2
                                    + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t3) for a in (0, 1)))
    out.append(pts[-2])
    return out


def resample(line, spacing=0.8):
    out = [line[0]]
    carried = 0.0
    for start, end in zip(line, line[1:]):
        length = math.dist(start, end)
        if length == 0:
            continue
        position = spacing - carried
        while position < length:
            t = position / length
            out.append((start[0] + (end[0] - start[0]) * t, start[1] + (end[1] - start[1]) * t))
            position += spacing
        carried = (carried + length) % spacing
    out.append(line[-1])
    return out


def centre_line(item):
    points = item['points']
    if item['smooth']:
        return resample(catmull_rom(points, item['closed']))
    corners = points + [points[0]] if item['closed'] else points
    return resample(corners)


def number(value):
    return f'{value:.2f}'.rstrip('0').rstrip('.')


def line_path(line, closed=False):
    head = f'M{number(line[0][0])} {number(line[0][1])}'
    body = ''.join(f'L{number(x)} {number(y)}' for x, y in line[1:])
    return head + body + ('Z' if closed else '')


def wobble(line, amount, rng, wave=1.0):
    """Shifts a line by slow waves; a lower wave keeps the shape square and only lets the line breathe."""
    phases = [rng.uniform(0, 6.28) for _ in range(4)]
    out = []
    for index, (x, y) in enumerate(line):
        s = index * 0.8 * wave
        out.append((x + amount * (math.sin(s * 0.55 + phases[0]) + 0.5 * math.sin(s * 1.3 + phases[1])),
                    y + amount * (math.sin(s * 0.6 + phases[2]) + 0.5 * math.sin(s * 1.4 + phases[3]))))
    return out


def brush_outline(line, width, rng):
    """One brush stroke as a filled shape: set down heavily, swelling, lifted to a point."""
    count = len(line)
    left, right = [], []
    for index, (x, y) in enumerate(line):
        before = line[max(index - 1, 0)]
        after = line[min(index + 1, count - 1)]
        dx, dy = after[0] - before[0], after[1] - before[1]
        length = math.hypot(dx, dy) or 1
        t = index / max(count - 1, 1)
        press = min(1.0, (t / 0.1) ** 0.5 if t < 0.1 else 1.0) * (0.72 + 0.28 * math.sin(min(t * 2.2, 1) * math.pi / 2))
        lift = (1 - t) ** 0.5 if t > 0.35 else (0.65 ** 0.5)
        half = width / 2 * press * (lift / (0.65 ** 0.5)) * (1 + rng.uniform(-0.06, 0.06))
        half = max(half, 0.1)
        left.append((x - dy / length * half, y + dx / length * half))
        right.append((x + dy / length * half, y - dx / length * half))
    return line_path(left + right[::-1], closed=True)


def gear_points(radius=9.6, root=7.1, teeth=8, centre=(12, 12)):
    points = []
    for tooth in range(teeth):
        base = 2 * math.pi * tooth / teeth - math.pi / 2
        step = 2 * math.pi / teeth
        for offset, r in ((-0.30, root), (-0.17, radius), (0.17, radius), (0.30, root)):
            angle = base + offset * step
            points.append((centre[0] + r * math.cos(angle), centre[1] + r * math.sin(angle)))
    return points


def circle_points(radius, centre=(12, 12), count=8):
    return [(centre[0] + radius * math.cos(2 * math.pi * n / count), centre[1] + radius * math.sin(2 * math.pi * n / count))
            for n in range(count)]


S = stroke
SKELETONS = {
    'back': [S([(15.6, 4.2), (8, 12.2)]), S([(8, 11.8), (15.6, 19.8)])],
    'pencil': [S([(5.3, 15.4), (15.6, 5.1)]), S([(8.6, 18.7), (18.9, 8.4)]),
               S([(15.6, 5.1), (17.4, 4.3), (19.7, 6.6), (18.9, 8.4)], smooth=True),
               S([(5.3, 15.4), (4.1, 19.9), (8.6, 18.7)]), S([(13.7, 7), (17, 10.3)], weight=.7)],
    'eraser': [S([(3.8, 15), (13.4, 5.2), (20.6, 11.4), (12, 20), (8.4, 20)], closed=True),
               S([(8.4, 10.2), (15.4, 16.7)], weight=.75), S([(14.6, 20.6), (20.8, 20.6)], weight=.7)],
    'bulb': [S([(9.1, 17), (8.4, 15), (5.7, 11.6), (5.8, 7.2), (9, 3.9), (12, 3.2), (15, 3.9), (18.2, 7.2), (18.3, 11.6), (15.6, 15), (14.9, 17)], smooth=True),
             S([(9, 17.2), (15, 17.2)], weight=.8), S([(9.7, 20), (14.3, 20)], weight=.8)],
    'undo': [S([(8.8, 4.2), (3.8, 9.2)]), S([(3.8, 9.2), (8.8, 14.2)]),
             S([(3.8, 9.2), (14, 9.2), (18.2, 10.6), (20.2, 14.2), (18.2, 18), (14, 19.4), (9.6, 19.4)], smooth=True)],
    'trophy': [S([(7, 3.4), (17, 3.4)], weight=.9),
               S([(7, 3.4), (7.2, 8.4), (8.8, 12), (12, 14), (15.2, 12), (16.8, 8.4), (17, 3.4)], smooth=True),
               S([(7, 5.2), (3.8, 5.2), (4.2, 8.8), (7.4, 10.2)], smooth=True, weight=.7),
               S([(17, 5.2), (20.2, 5.2), (19.8, 8.8), (16.6, 10.2)], smooth=True, weight=.7),
               S([(12, 14), (12, 18)], weight=.9), S([(8, 20.6), (16, 20.6)])],
    'gear': [S(gear_points(), closed=True), S(circle_points(2.9), smooth=True, closed=True, weight=.75)],
    'play': [S([(7.2, 4), (20, 12)]), S([(20, 12), (7.2, 20)]), S([(7.2, 20), (7.2, 4)])],
    # Things the style would really hold
    'lantern': [S([(12, 4.8), (18, 6.4), (20.2, 11.6), (18, 16.8), (12, 18.4), (6, 16.8), (3.8, 11.6), (6, 6.4)], smooth=True, closed=True),
                S([(5.4, 9), (18.6, 9)], weight=.42), S([(4.4, 11.8), (19.6, 11.8)], weight=.42), S([(5.4, 14.6), (18.6, 14.6)], weight=.42),
                S([(7.6, 3.6), (16.4, 3.6)], weight=1.0), S([(7.6, 19.6), (16.4, 19.6)], weight=1.0),
                S([(12, 1.2), (12, 3.4)], weight=.55), S([(12, 20), (12, 23)], weight=.55)],
    'chalkstick': [S([(17.2, 3.4), (20.8, 7), (11.8, 16), (8.2, 12.4)], closed=True),
                   S([(14.4, 6.2), (18, 9.8)], weight=.7),
                   S([(2.8, 20.6), (6.6, 18.8), (9.8, 20.8), (13.8, 19), (18.8, 20.6)], smooth=True)],
    'duster': [S([(3.4, 10), (20.6, 10), (20.6, 19.4), (3.4, 19.4)], closed=True),
               S([(6, 10), (6.8, 5.2), (17.2, 5.2), (18, 10)]),
               S([(3.4, 15.2), (20.6, 15.2)], weight=.75),
               S([(7, 16.8), (6.4, 18.2)], weight=.5), S([(11, 16.8), (10.4, 18.2)], weight=.5), S([(15, 16.8), (14.4, 18.2)], weight=.5), S([(18.6, 16.8), (18, 18.2)], weight=.5)],
}


def svg(body, extra=''):
    return f'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"{extra}>{body}</svg>'


# ---------- Each style's hand ----------

def minimal(key):
    name = {'back': 'ChevronLeft', 'pencil': 'Pencil', 'eraser': 'Eraser', 'bulb': 'Lightbulb', 'undo': 'Undo2',
            'trophy': 'Trophy', 'gear': 'Settings', 'play': 'Play'}[key]
    return svg(f'<g stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{LUCIDE[name]}</g>')


def paper(key):
    """A steady pen: the shape stays square, the line only breathes, and the main stroke is gone over once, closely."""
    rng = random.Random('paper' + key)
    parts = []
    for item in SKELETONS[key]:
        if item.get('dot'):
            parts.append(dot_mark(item))
            continue
        line = centre_line(item)
        width = 1.75 * (0.85 + 0.15 * item['weight'])
        parts.append(f'<path d="{line_path(wobble(line, 0.15, rng, wave=.5))}" stroke-width="{number(width)}"/>')
    main = max((item for item in SKELETONS[key] if not item.get('dot')), key=lambda item: len(centre_line(item)))
    line = centre_line(main)
    parts.append(f'<path d="{line_path(wobble(line[:max(len(line) * 3 // 5, 2)], 0.32, rng, wave=.5))}" stroke-width=".8" opacity=".45"/>')
    return svg(f'<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">{"".join(parts)}</g>')


def chalk(key):
    """A steady hand with a thick stick: the character is in the skips and the dust, not in a shaky line."""
    rng = random.Random('chalk' + key)
    parts = []
    for item in SKELETONS[key]:
        if item.get('dot'):
            parts.append(dot_mark(item))
            continue
        line = centre_line(item)
        width = 2.5 * (0.7 + 0.3 * item['weight'])
        gaps = f'{rng.uniform(6, 10):.1f} .45 {rng.uniform(3, 5):.1f} .6 {rng.uniform(7, 12):.1f} .35'
        parts.append(f'<path d="{line_path(wobble(line, 0.17, rng, wave=.5))}" stroke-width="{number(width)}" stroke-dasharray="{gaps}"/>')
        parts.append(f'<path d="{line_path(wobble(line, 0.3, rng, wave=.6))}" stroke-width=".65" opacity=".4"/>')
    return svg(f'<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">{"".join(parts)}</g>')


def ink(key):
    rng = random.Random('ink' + key)
    parts = []
    for item in SKELETONS[key]:
        if item.get('dot'):
            parts.append(dot_mark(item))
            continue
        line = wobble(centre_line(item), 0.1, rng)
        parts.append(f'<path d="{brush_outline(line, 3.1 * item["weight"], rng)}"/>')
    return svg(f'<g fill="currentColor">{"".join(parts)}</g>')


def ink_brush():
    """毛筆: the bamboo handle, its collar and a full, pointed tip."""
    rng = random.Random('inkbrush')
    handle = resample([(20.4, 3), (12.8, 10.8)])
    handle_shape = brush_outline(list(reversed(handle)), 2.7, rng)
    tip = ('M12.4 9.6C11 10.2 9.7 11.4 8.8 12.8 7.5 14.9 6.3 17.5 3.6 20.9 7.4 19.7 10.5 17.8 12.6 15.6 '
           '13.8 14.4 14.5 13 14.8 11.9Z')
    return svg(f'<g fill="currentColor"><path d="{handle_shape}"/><path d="{tip}"/>'
               '<path d="M12.2 8.6l3.6 3.6-.9.8-3.5-3.5Z" opacity=".55"/></g>')


def tactile(key):
    shapes = {
        'back': '<path d="M15.6 5L8.4 12l7.2 7" fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>',
        'pencil': '<path d="M3.2 20.8l1.3-5.4L15.3 4.6a2.9 2.9 0 0 1 4.1 0a2.9 2.9 0 0 1 0 4.1L8.6 19.5z"/>',
        'eraser': '<path d="M13 3.9L3.7 13.2a2.6 2.6 0 0 0 0 3.7l3 3a2.6 2.6 0 0 0 1.8.8h3.2a2.6 2.6 0 0 0 1.8-.8l7.3-7.2a2.6 2.6 0 0 0 0-3.7l-4.2-5.1a2.6 2.6 0 0 0-3.6 0z"/>',
        'bulb': '<path d="M12 2A7.6 7.6 0 0 0 7.6 15.8c.7.6 1 1.2 1 2h6.8c0-.8.3-1.4 1-2A7.6 7.6 0 0 0 12 2z"/><rect x="8.8" y="18.9" width="6.4" height="3.3" rx="1.5"/>',
        'undo': '<path d="M9 4.6L4.4 9.2 9 13.8M4.8 9.2h9.4a5.3 5.3 0 0 1 0 10.6h-3.4" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>',
        'trophy': '<path d="M6.4 2.4h11.2v7.4a5.6 5.6 0 0 1-11.2 0z"/><path d="M6.6 5H3.8c-.2 3 1 4.6 3 5M17.4 5h2.8c.2 3-1 4.6-3 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><rect x="10.4" y="14.6" width="3.2" height="4.4" /><rect x="6.8" y="18.2" width="10.4" height="3.8" rx="1.4"/>',
        'gear': '<path fill-rule="evenodd" d="' + line_path(gear_points(10.6, 7.8), closed=True) + 'M12 8.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z"/>',
        'play': '<path d="M6.4 4.4v15.2a1.7 1.7 0 0 0 2.6 1.4l11.4-7.6a1.7 1.7 0 0 0 0-2.8L9 3a1.7 1.7 0 0 0-2.6 1.4z"/>',
    }
    highlights = {
        'back': '', 'undo': '',
        'pencil': '<path d="M14.2 6.2l3.6 3.6" stroke="#fff" stroke-opacity=".5" stroke-width="1.4"/>',
        'eraser': '<path d="M8.2 8.6l7.2 7.2" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>',
        'bulb': '<path d="M8 8.6a4.6 4.6 0 0 1 3-3.1" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" stroke-linecap="round"/>',
        'trophy': '<path d="M8.8 4.6v4.6" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"/>',
        'gear': '',
        'play': '<path d="M8.4 6.8v5" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"/>',
    }
    shape = shapes[key]
    return svg(f'<g fill="currentColor"><g transform="translate(0 1.3)" opacity=".28">{shape}</g>{shape}{highlights[key]}</g>')


CYBER_SHAPES = {
    'back': 'M16 3.6L7.6 12l8.4 8.4M20.6 12h-6.4',
    'pencil': 'M3.6 20.4v-5L14.8 4.2h3l2 2v3L8.6 20.4zM12.6 6.4l5 5',
    'eraser': 'M8 4.8h13.2v14.4H8L2 12zM11.8 9l5.6 6M17.4 9l-5.6 6',
    'bulb': 'M8 2.6h8l4 4v5.2l-4 4H8l-4-4V6.6zM9 15.8v3.4h6v-3.4M10.4 22.2h3.2',
    'undo': 'M8.4 3.8L3.2 9l5.2 5.2M3.2 9h13.4l4 4v3.6l-4 4H9',
    'trophy': 'M7 2.8h10v7.4L14 14h-4l-3-3.8zM7 5H3v3.4L7 12M17 5h4v3.4L17 12M12 14v4M7 21.2v-1l2-2h6l2 2v1z',
    'gear': line_path(gear_points(10.2, 7.4, teeth=6), closed=True) + 'M12 8.6l3.4 3.4-3.4 3.4L8.6 12z',
    'play': 'M6 3h2l12 8v2L8 21H6z',
}


def cyber(key):
    """A neon tube: a sharp core over two soft halos, all one gradient from cyan to magenta."""
    d = CYBER_SHAPES[key]
    common = f'd="{d}" fill="none" stroke="url(#cyber-line)" stroke-linecap="butt" stroke-linejoin="miter"'
    return svg(f'<path {common} stroke-width="5" opacity=".1"/><path {common} stroke-width="3" opacity=".22"/><path {common} stroke-width="1.7"/>')


BLUEPRINT_MARKS = {
    'back': 'M8 1.8v5M8 17.2v5M20 12h3',
    'eraser': 'M2.4 21.6h19.2M2.4 20.2v2.8M21.6 20.2v2.8',
    'bulb': 'M12 .6v4M12 19v4.4M2.6 9.4h18.8',
    'undo': 'M2 9h20M15 2v6M15 15v7',
    'trophy': 'M12 .6v22.8M2 7h20',
    'gear': 'M12 .4v23.2M.4 12h23.2',
    'play': 'M3 12h19M5 2.4v19.2',
}


def blueprint(key, name):
    marks = f'<path d="{BLUEPRINT_MARKS[key]}" stroke-width=".6" stroke-dasharray="2.4 1 .6 1" opacity=".7"/>' if BLUEPRINT_MARKS.get(key) else ''
    return svg(f'<g stroke="currentColor" fill="none" stroke-linecap="square" stroke-linejoin="miter">{marks}'
               f'<g stroke-width="1.35">{LUCIDE[name]}</g></g>')


def blueprint_pen():
    """A technical pen laid against a scale."""
    return svg('<g stroke="currentColor" fill="none" stroke-linecap="square" stroke-linejoin="miter">'
               '<path d="M18.4 2.4l3.2 3.2L11.4 15.8l-3.2-3.2z" stroke-width="1.35"/><path d="M8.2 12.6l-3.8 5 5-3.8" stroke-width="1.35"/>'
               '<path d="M15.8 5l3.2 3.2" stroke-width=".8"/>'
               '<path d="M1.4 21.8h21.2" stroke-width="1.35"/><path d="M5 21.8v-1.6M9 21.8v-1.6M13 21.8v-1.6M17 21.8v-1.6M21 21.8v-1.6" stroke-width=".7"/></g>')


AURORA_FILL = {'pencil', 'eraser', 'bulb', 'trophy', 'gear', 'play'}


def aurora(key, name):
    shape = LUCIDE[name]
    fill = f'<g fill="url(#aurora-glass)" stroke="none">{shape}</g>' if key in AURORA_FILL else ''
    return svg(f'<g transform="translate(1.5 1)" opacity=".3" stroke="url(#aurora-line)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{shape}</g>'
               f'{fill}<g stroke="url(#aurora-line)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">{shape}</g>')


def pixel(key):
    if key == 'trophy':
        icon = pixel_icon(PIXEL_ROWS['trophy'])
    elif key == 'gear':
        # Four big teeth and four small corner ones round a hole, picked from six tries: the first read as a pillar
        icon = pixel_icon(['...##...', '.#.##.#.', '..####..', '###..###', '###..###', '..####..', '.#.##.#.', '...##...'])
    else:
        icon = PARTS['Pixel']['icons'][key]
    body = icon[icon.index('>') + 1:icon.rindex('</svg>')]
    return f'<svg viewBox="0 0 8 8" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">{body}</svg>'


LUCIDE_NAME = {'back': 'ChevronLeft', 'pencil': 'Pencil', 'eraser': 'Eraser', 'bulb': 'Lightbulb', 'undo': 'Undo2',
               'trophy': 'Trophy', 'gear': 'Settings', 'play': 'Play'}

COLUMNS = [('back', '返回', 20), ('pencil', '筆記', 14), ('eraser', '擦除', 14), ('bulb', '提示', 11),
           ('undo', '復原', 14), ('trophy', '獎盃', 14), ('gear', '設定', 22), ('play', '播放', 20)]


def hand_row(draw, swaps=None):
    swaps = swaps or {}
    return {key: swaps.get(key, (draw(key), ''))[0] for key, _, _ in COLUMNS}, {key: swaps[key][1] for key in swaps}


ROWS = [
    ('極簡', '目前的 lucide，作為對照', {'bg': '#F5F4F1', 'tile': '#FFFFFF', 'fg': '#1A1918', 'sub': '#555452', 'icon': '#1A1918'}, *hand_row(minimal)),
    ('實體方塊', '實心粗短、帶厚度和反光，像按得下去的鍵', {'bg': '#EBE7E0', 'tile': '#FCFBF8', 'fg': '#2A2724', 'sub': '#5B554D', 'icon': '#1F5C3A'}, *hand_row(tactile)),
    ('紙本筆記', '鋼筆手繪，形狀端正，線條略有起伏，主線重描一小段', {'bg': '#F4EDE0', 'tile': '#FBF7EF', 'fg': '#2F2C35', 'sub': '#5A5560', 'icon': '#2B4A7A'}, *hand_row(paper)),
    ('8-bit 電玩', '8×8 點陣，沿用現有的設計稿', {'bg': '#9BBC0F', 'tile': '#8BAC0F', 'fg': '#0F380F', 'sub': '#0F380F', 'icon': '#0F380F'}, *hand_row(pixel)),
    ('賽博龐克', '只有折線和切角，青到洋紅的霓虹漸層', {'bg': '#07070D', 'tile': '#0E0F1C', 'fg': '#E6F6FF', 'sub': '#B4C6D2', 'icon': '#FF2BD6'},
     *hand_row(lambda key: cyber(key))),
    ('水墨和紙', '毛筆筆觸，重下輕收，有粗細', {'bg': '#F2ECDF', 'tile': '#FBF7EE', 'fg': '#1E1B16', 'sub': '#544E44', 'icon': '#1E1B16'},
     *hand_row(ink, {'pencil': (ink_brush(), '毛筆'), 'bulb': (ink('lantern'), '燈籠')})),
    ('黑板粉筆', '粗粉筆線，形狀端正，靠斷點和粉塵帶出質感', {'bg': '#2E4B3C', 'tile': '#30503F', 'fg': '#F4F1E8', 'sub': '#D6D8CC', 'icon': '#F4F1E8'},
     *hand_row(chalk, {'pencil': (chalk('chalkstick'), '粉筆'), 'eraser': (chalk('duster'), '板擦')})),
    ('藍圖工程', '細製圖線、直角線頭，加中心線標記', {'bg': '#123F78', 'tile': '#1B477D', 'fg': '#F2F7FF', 'sub': '#D3E0F2', 'icon': '#F2F7FF'},
     *hand_row(lambda key: blueprint(key, LUCIDE_NAME[key]), {'pencil': (blueprint_pen(), '製圖筆')})),
    ('極光玻璃', '圓潤漸層線，淡玻璃填色和一道殘光', {'bg': '#060914', 'tile': '#0E1226', 'fg': '#F2F5FF', 'sub': '#B9C1DA', 'icon': '#A897FF'},
     *hand_row(lambda key: aurora(key, LUCIDE_NAME[key]))),
]
# Cyber's eraser is a delete key, a thing the style would really press
ROWS[4][4]['eraser'] = '刪除鍵'


def sized(icon, size):
    return icon.replace('<svg ', f'<svg width="{size}" height="{size}" ', 1)


def without_marks(icon):
    """Below 16px construction lines only muddy the shape, so the smallest size leaves them out."""
    return re.sub(r'<path d="[^"]*" stroke-width="\.6" stroke-dasharray="[^"]*" opacity="\.7"/>', '', icon)


def cell(icon, smallest, swap, colors):
    note = f'<small>{swap}</small>' if swap else ''
    tiny = without_marks(icon) if smallest < 16 else icon
    return (f'<div class="cell" style="background:{colors["tile"]};color:{colors["icon"]}">'
            f'<div class="sizes">{sized(icon, 44)}{sized(icon, 22)}{sized(tiny, smallest)}</div>{note}</div>')


def row(name, direction, colors, icons, swaps):
    cells = ''.join(cell(icons[key], smallest, swaps.get(key, ''), colors) for key, _, smallest in COLUMNS)
    return (f'<section class="row" style="background:{colors["bg"]}">'
            f'<div class="label"><h2 style="color:{colors["fg"]}">{name}</h2><p style="color:{colors["sub"]}">{direction}</p></div>'
            f'<div class="cells">{cells}</div></section>')


CSS = '''
body{margin:0}
*{box-sizing:border-box}
.page{width:%dpx;background:#F5F4F1;color:#1A1918;font-family:'Noto Sans TC',-apple-system,'PingFang TC',system-ui,sans-serif;padding:48px;display:flex;flex-direction:column;gap:10px}
.kicker{margin:0 0 8px;font:500 13px/1 'IBM Plex Mono',monospace;letter-spacing:.08em;color:#555452}
h1{margin:0 0 10px;font-size:40px;line-height:1.15;font-weight:700}
.intro{margin:0 0 14px;font-size:16px;line-height:1.6;color:#555452;max-width:860px}
.heads{display:grid;grid-template-columns:172px repeat(8,minmax(0,1fr));gap:6px;padding:0 10px}
.heads span{font-size:14px;font-weight:700;text-align:center;line-height:1.3}
.heads span small{display:block;font:500 12px/1.4 'IBM Plex Mono',monospace;color:#555452}
.row{display:grid;grid-template-columns:172px minmax(0,1fr);gap:6px;padding:10px;border-radius:16px;align-items:stretch}
.label{padding:6px 12px 6px 6px;display:flex;flex-direction:column;justify-content:center;gap:4px}
.label h2{margin:0;font-size:16px;font-weight:700}
.label p{margin:0;font-size:12.5px;line-height:1.45}
.cells{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px}
.cell{position:relative;border-radius:12px;padding:0 4px;min-height:100px;display:flex;align-items:center;justify-content:center}
.sizes{display:flex;align-items:center;justify-content:center;gap:8px}
.cell small{position:absolute;left:0;right:0;bottom:6px;text-align:center;font-size:12px;line-height:1.2;font-weight:700}
''' % WIDTH

DEFS = ('<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
        '<linearGradient id="aurora-line" gradientUnits="userSpaceOnUse" x1="2" y1="3" x2="22" y2="21">'
        '<stop offset="0" stop-color="#4FE3C1"/><stop offset=".55" stop-color="#A897FF"/><stop offset="1" stop-color="#FF8CC6"/></linearGradient>'
        '<linearGradient id="aurora-glass" gradientUnits="userSpaceOnUse" x1="2" y1="3" x2="22" y2="21">'
        '<stop offset="0" stop-color="#4FE3C1" stop-opacity=".22"/><stop offset="1" stop-color="#FF8CC6" stop-opacity=".22"/></linearGradient>'
        '<linearGradient id="cyber-line" gradientUnits="userSpaceOnUse" x1="3" y1="3" x2="21" y2="21">'
        '<stop offset=".3" stop-color="#00F0FF"/><stop offset=".7" stop-color="#FF2BD6"/></linearGradient>'
        '</defs></svg>')


def build():
    heads = '<span></span>' + ''.join(f'<span>{label}<small>{smallest}px</small></span>' for _, label, smallest in COLUMNS)
    rows = ''.join(row(*item) for item in ROWS)
    return f'''<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<title>Icon 風格方向</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;700&family=IBM+Plex+Mono:wght@500&display=swap">
<style>{CSS}</style>
</helmet>
<div class="page" style="min-height:{HEIGHT}px">
{DEFS}
<header><p class="kicker">ICONS · DIRECTION · 8 × 9</p><h1>8 個 Icon，看每個風格的畫法</h1><p class="intro">每格由左到右是 44px、22px 和這個 Icon 實際最小的尺寸（標在欄名下方）。方向定了再補齊全部 43 個。格子下的字代表這個風格換了物件。</p></header>
<div class="heads">{heads}</div>
{rows}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{WIDTH},"height":{HEIGHT}}}}}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{}};
  }}
}}
</script>
</body>
</html>
'''


if __name__ == '__main__':
    os.makedirs(os.path.join(HERE, 'out/project'), exist_ok=True)
    path = os.path.join(HERE, 'out/project/IconsDirection.dc.html')
    source = build()
    open(path, 'w').write(source)
    print(path, len(source), 'bytes')
