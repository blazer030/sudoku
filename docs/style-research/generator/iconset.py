# All 43 icons in all nine styles, one row per icon and one column per style, so a row compares an icon across
# styles and a column checks that a style holds together. Eight were settled on the direction board (iconstyles.py);
# the rest are drawn here in the same hands. Run: python3 iconset.py, then copy out/project/IconsAll.dc.html into project/.
import os
import re

import iconstyles as base
from glyphs import PIXEL_ROWS, pixel_icon
from iconinventory import GROUPS
from iconstyles import (DEFS, LUCIDE, PARTS, S, SKELETONS, aurora, blueprint, blueprint_pen, chalk, cyber, dot, ink, ink_brush, minimal, paper,
                        pixel, sized, svg, tactile, without_marks)

HERE = os.path.dirname(os.path.abspath(__file__))
WIDTH = 1480
HEIGHT = 4250

# The eight settled icons keep the direction board's own keys
SETTLED = {'ChevronLeft': 'back', 'Pencil': 'pencil', 'Eraser': 'eraser', 'Lightbulb': 'bulb', 'Undo2': 'undo', 'Trophy': 'trophy',
           'Settings': 'gear', 'Play': 'play'}


def ring(radius, centre=(12, 12), weight=1.0, count=12):
    return S(base.circle_points(radius, centre, count), smooth=True, closed=True, weight=weight)


PENCIL = SKELETONS['pencil']
REWIND = [S([(3.4, 12), (6, 18.2), (12, 20.6), (18, 18.2), (20.6, 12), (18, 5.8), (12, 3.2), (7, 5), (3.6, 8)], smooth=True),
          S([(3.4, 3.2), (3.4, 8.2), (8.4, 8.2)], weight=.85)]
EYE = S([(2.4, 12), (7, 6.8), (12, 5.2), (17, 6.8), (21.6, 12), (17, 17.2), (12, 18.8), (7, 17.2)], smooth=True, closed=True)
STAR = S([(11, 3.4), (13, 9), (18.8, 11), (13, 13), (11, 18.8), (9, 13), (3.2, 11), (9, 9)], closed=True)

SKELETONS.update({
    'ChevronRight': [S([(8.4, 4.2), (16, 12.2)]), S([(16, 11.8), (8.4, 19.8)])],
    'PencilLine': PENCIL + [S([(13, 20.9), (20.9, 20.9)], weight=.8)],
    'StickyNote': [S([(4, 4), (20, 4), (20, 14.4), (14.4, 20), (4, 20)], closed=True), S([(20, 14.4), (14.4, 14.4), (14.4, 20)], weight=.7)],
    'Highlighter': [S([(9, 11.6), (15.6, 5), (20, 9.4), (13.4, 16)], closed=True), S([(9, 11.6), (6.8, 15.4), (9.6, 18.2), (13.4, 16)], weight=.8),
                    S([(6.8, 15.4), (3.8, 19.4), (7.6, 19.6), (9.6, 18.2)], weight=.8), S([(13, 21), (20.9, 21)], weight=.8)],
    'RotateCcw': REWIND,
    'History': REWIND + [S([(12, 7.6), (12, 12.4), (15.6, 14.2)], weight=.75)],
    'Sparkles': [STAR, S([(18.9, 3), (18.9, 7.4)], weight=.65), S([(16.7, 5.2), (21.1, 5.2)], weight=.65),
                 S([(5, 18.2), (5, 21.2)], weight=.55), S([(3.5, 19.7), (6.5, 19.7)], weight=.55)],
    'Wand2': [S([(3, 19), (14.4, 7.6), (16.4, 9.6), (5, 21)], closed=True, weight=.85), S([(19, 2.8), (19, 7)], weight=.6), S([(16.9, 4.9), (21.1, 4.9)], weight=.6),
              S([(8.6, 3), (8.6, 6)], weight=.5), S([(7.1, 4.5), (10.1, 4.5)], weight=.5), S([(19.6, 14.6), (19.6, 17.6)], weight=.5), S([(18.1, 16.1), (21.1, 16.1)], weight=.5)],
    'ScanSearch': [S([(3.4, 8), (3.4, 3.4), (8, 3.4)], weight=.85), S([(16, 3.4), (20.6, 3.4), (20.6, 8)], weight=.85), S([(20.6, 16), (20.6, 20.6), (16, 20.6)], weight=.85),
                   S([(8, 20.6), (3.4, 20.6), (3.4, 16)], weight=.85), ring(3.5, (11.3, 11.3), .75), S([(14, 14), (16.8, 16.8)], weight=.8)],
    'Eye': [EYE, ring(2.8, weight=.8)],
    'EyeOff': [EYE, ring(2.6, weight=.7), S([(3.4, 3.4), (20.6, 20.6)])],
    'TriangleAlert': [S([(12, 3.2), (21.8, 20.2), (2.2, 20.2)], closed=True), S([(12, 9.2), (12, 14)], weight=.85), dot(12, 17)],
    'CircleAlert': [ring(9.2), S([(12, 7.2), (12, 12.8)], weight=.85), dot(12, 16.4)],
    'CircleHelp': [ring(9.2), S([(9.2, 9.4), (10, 7.6), (12, 7), (14.2, 7.8), (14.8, 9.8), (13.6, 11.4), (12, 12.6), (12, 13.6)], smooth=True, weight=.8), dot(12, 16.8)],
    'Info': [ring(9.2), S([(12, 11.2), (12, 16.8)], weight=.85), dot(12, 7.8)],
    'ListFilter': [S([(3.4, 6), (20.6, 6)]), S([(6.6, 12), (17.4, 12)]), S([(9.8, 18), (14.2, 18)])],
    'LayoutGrid': [S([(x, y), (x + 7, y), (x + 7, y + 7), (x, y + 7)], closed=True, weight=.85) for x, y in ((3.4, 3.4), (13.6, 3.4), (3.4, 13.6), (13.6, 13.6))],
    'X': [S([(5.4, 5.4), (18.6, 18.6)]), S([(18.6, 5.4), (5.4, 18.6)])],
    'Check': [S([(4.6, 12.6), (9.8, 17.8)]), S([(9.8, 17.8), (19.6, 6.4)])],
    'Plus': [S([(12, 4.4), (12, 19.6)]), S([(4.4, 12), (19.6, 12)])],
    'Pause': [S([(x, 4), (x + 4, 4), (x + 4, 20), (x, 20)], closed=True) for x in (6, 14)],
    'Timer': [ring(8, (12, 14)), S([(12, 14), (14.6, 10.8)], weight=.8), S([(9.6, 2.8), (14.4, 2.8)], weight=.8), S([(12, 2.8), (12, 6)], weight=.7)],
    'Save': [S([(4, 3.6), (16.4, 3.6), (20.4, 7.6), (20.4, 20.4), (4, 20.4)], closed=True), S([(8, 3.6), (8, 8.4), (15, 8.4)], weight=.7),
             S([(7.6, 20.4), (7.6, 13.6), (16.4, 13.6), (16.4, 20.4)], weight=.7)],
    'ExternalLink': [S([(10.4, 5.4), (4.4, 5.4), (4.4, 19.6), (18.6, 19.6), (18.6, 13.6)]), S([(10.8, 13.2), (20.2, 3.8)], weight=.85), S([(14.4, 3.8), (20.2, 3.8), (20.2, 9.6)], weight=.85)],
    'ChartBar': [S([(3.6, 3.4), (3.6, 20.4), (20.6, 20.4)]), S([(7.8, 6.6), (11.4, 6.6)], weight=.9), S([(7.8, 11.4), (19, 11.4)], weight=.9), S([(7.8, 16.2), (15.4, 16.2)], weight=.9)],
    'Gamepad2': [S([(6.6, 7.4), (17.4, 7.4), (20.6, 10.6), (21.6, 16), (19.4, 18.2), (16, 15.8), (8, 15.8), (4.6, 18.2), (2.4, 16), (3.4, 10.6)], smooth=True, closed=True),
                 S([(6.3, 11.6), (10.1, 11.6)], weight=.7), S([(8.2, 9.7), (8.2, 13.5)], weight=.7), dot(15, 12.6, 1), dot(17.6, 10.4, 1)],
    'Languages': [S([(3.4, 5.4), (13, 5.4)], weight=.8), S([(8.2, 3.2), (8.2, 5.4)], weight=.7), S([(11.2, 5.4), (9.8, 10), (4.4, 15)], smooth=True, weight=.75),
                  S([(5.8, 9.8), (8.8, 13.4), (12, 15)], smooth=True, weight=.7), S([(12.8, 21), (17, 10.6), (21.2, 21)], weight=.85), S([(14.2, 17.6), (19.8, 17.6)], weight=.7)],
    'Database': [S([(3.4, 5.4), (7, 3.2), (12, 2.6), (17, 3.2), (20.6, 5.4), (17, 7.6), (12, 8.2), (7, 7.6)], smooth=True, closed=True),
                 S([(3.4, 5.4), (3.4, 18.6)], weight=.9), S([(20.6, 5.4), (20.6, 18.6)], weight=.9),
                 S([(3.4, 12), (7, 14.2), (12, 14.8), (17, 14.2), (20.6, 12)], smooth=True, weight=.8), S([(3.4, 18.6), (7, 20.8), (12, 21.4), (17, 20.8), (20.6, 18.6)], smooth=True)],
    'Trash2': [S([(3.4, 6.2), (20.6, 6.2)]), S([(8.6, 6), (9.2, 3.2), (14.8, 3.2), (15.4, 6)], weight=.7), S([(5.4, 6.2), (6.4, 20.8), (17.6, 20.8), (18.6, 6.2)]),
               S([(10, 10.4), (10, 16.6)], weight=.65), S([(14, 10.4), (14, 16.6)], weight=.65)],
    'Palette': [S([(12, 3), (18.4, 5.4), (21, 11.4), (18.6, 16), (14.6, 15.6), (13.4, 18.4), (12.6, 21), (6.4, 19), (3, 12), (5.6, 5.6)], smooth=True, closed=True),
                dot(7.8, 11, 1.2), dot(10.4, 7.4, 1.2), dot(14.8, 7.6, 1.2), dot(17.4, 11, 1.2)],
    'Shapes': [S([(12, 2.8), (16.6, 10.2), (7.4, 10.2)], closed=True), S([(3.4, 13.4), (10.4, 13.4), (10.4, 20.4), (3.4, 20.4)], closed=True), ring(3.6, (17.2, 16.9), count=8)],
    'SunMoon': [S([(8, 9), (4.6, 11.6), (3.8, 15), (5.6, 19), (9.6, 20.6), (13, 19.6), (15, 16.4), (12.4, 17), (9.6, 16), (8, 13.4)], smooth=True, closed=True, weight=.85),
                S([(12, 8), (15, 9), (16, 12)], smooth=True, weight=.7),
                S([(12, 2.4), (12, 4.6)], weight=.65), S([(19.2, 4.8), (17.6, 6.4)], weight=.65), S([(19.4, 12), (21.6, 12)], weight=.65)],
    'Smartphone': [S([(7, 2.6), (17, 2.6), (18.4, 4), (18.4, 20), (17, 21.4), (7, 21.4), (5.6, 20), (5.6, 4)], closed=True), S([(11, 18.2), (13, 18.2)], weight=.7)],
    'Crosshair': [ring(8.6), S([(12, 1.8), (12, 6.6)], weight=.85), S([(12, 17.4), (12, 22.2)], weight=.85), S([(1.8, 12), (6.6, 12)], weight=.85), S([(17.4, 12), (22.2, 12)], weight=.85)],
    'Hash': [S([(4, 9), (20.6, 9)]), S([(3.4, 15), (20, 15)]), S([(10.4, 3.4), (8.2, 20.6)]), S([(15.8, 3.4), (13.6, 20.6)])],
})

# Two loaded bars of ink: a tapered stroke would read as two exclamation marks
INK_PAUSE = ('M5.4 3.7c1.6-.7 3.3-.7 4.9-.3.3 5.6.3 11.4-.1 17.2-1.5.6-3.1.6-4.6.1-.5-5.8-.5-11.4-.2-17z'
             'M13.9 3.5c1.6-.6 3.2-.5 4.8-.1.3 5.8.2 11.5-.2 17.2-1.5.5-3 .5-4.5.1-.4-5.8-.4-11.5-.1-17.2z')
CHALK_LINE = SKELETONS['chalkstick'][:2] + [S([(3, 20.8), (19.4, 20.8)])]


def cut_out(body, cut, name):
    """A solid shape with a glyph taken out of it, through an internal mask: the card shows through in every theme."""
    return (f'<mask id="tactile-{name}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff"/>'
            f'<g fill="#000" stroke="#000">{cut}</g></mask><g mask="url(#tactile-{name})">{body}</g>')


def thick(d, width):
    return f'<path d="{d}" fill="none" stroke="currentColor" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"/>'


def round_hole(x, y, radius):
    return f'M{x} {y - radius}a{radius} {radius} 0 1 0 0 {2 * radius}a{radius} {radius} 0 1 0 0-{2 * radius}z'


TACTILE_PENCIL = '<path d="M3.2 20.8l1.3-5.4L15.3 4.6a2.9 2.9 0 0 1 4.1 0a2.9 2.9 0 0 1 0 4.1L8.6 19.5z"/>'
TACTILE_CIRCLE = '<circle cx="12" cy="12" r="10.2"/>'
TACTILE_EYE = '<path fill-rule="evenodd" d="M12 4.6C6.6 4.6 3 8.6 1.4 12 3 15.4 6.6 19.4 12 19.4S21 15.4 22.6 12C21 8.6 17.4 4.6 12 4.6z' + round_hole(12, 12, 3.4) + '"/>'
TACTILE_REWIND = thick('M4 12a8 8 0 1 0 2.6-5.9L4 8.4', 3.4) + thick('M4 3.6v4.8h4.8', 3.4)
OUTLINE_OCTAGON = 'M8 2.6h8l5.4 5.4v8L16 21.4H8L2.6 16V8z'
CYBER_PENCIL = 'M3.6 20.4v-5L14.8 4.2h3l2 2v3L8.6 20.4zM12.6 6.4l5 5'
CYBER_REWIND = 'M3.4 12V8L8 3.4h8L20.6 8v8L16 20.6H8l-4.6-4.6M3.4 3.4V8H8'

TACTILE = {
    'ChevronRight': (thick('M8.4 5l7.2 7-7.2 7', 4.4), ''),
    'PencilLine': (TACTILE_PENCIL + thick('M13.6 21.4h7.4', 2.6), '<path d="M14.2 6.2l3.6 3.6" stroke="#fff" stroke-opacity=".5" stroke-width="1.4"/>'),
    'StickyNote': ('<path d="M5.5 3h13A2.5 2.5 0 0 1 21 5.5V14h-5a2 2 0 0 0-2 2v5H5.5A2.5 2.5 0 0 1 3 18.5v-13A2.5 2.5 0 0 1 5.5 3z"/><path d="M15.6 21l5.4-5.4h-4.4a1 1 0 0 0-1 1z"/>',
                   '<path d="M6 6.4h7" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"/>'),
    'Highlighter': ('<path d="M14.4 3.6a2 2 0 0 1 2.8 0l3.2 3.2a2 2 0 0 1 0 2.8l-7 7a2 2 0 0 1-2.8 0l-3.2-3.2a2 2 0 0 1 0-2.8z"/><path d="M6 15l3 3-2.2 2.4H3.2z"/>' + thick('M13.4 21.4h7.6', 2.2),
                    '<path d="M11 8.6l3.6-3.6" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"/>'),
    'RotateCcw': (TACTILE_REWIND, ''),
    'History': (TACTILE_REWIND + thick('M12 8.2v4.2l2.8 1.5', 2.4), ''),
    'Sparkles': ('<path d="M11 2.6l2.2 6.2 6.2 2.2-6.2 2.2L11 19.4l-2.2-6.2L2.6 11l6.2-2.2z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>' + thick('M19 3v4M17 5h4', 2.2) + thick('M5.4 18.6v2.8M4 20h2.8', 2), ''),
    'Wand2': (thick('M4 20L15 9', 4.2) + '<path d="M19 2.4l.9 2.7 2.7.9-2.7.9-.9 2.7-.9-2.7-2.7-.9 2.7-.9zM8.4 3l.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6zM19.6 14l.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6z"/>', ''),
    'ScanSearch': (thick('M3.6 8V3.6H8M16 3.6h4.4V8M20.4 16v4.4H16M8 20.4H3.6V16', 2.8) + '<circle cx="11.2" cy="11.2" r="3.4" fill="none" stroke="currentColor" stroke-width="2.6"/>' + thick('M14.2 14.2l2.6 2.6', 2.8), ''),
    'Eye': (TACTILE_EYE, ''),
    'EyeOff': (cut_out(TACTILE_EYE, '<path d="M3.4 3.4l17.2 17.2" stroke-width="5.4" fill="none"/>', 'eyeoff') + thick('M3.4 3.4l17.2 17.2', 2.8), ''),
    'TriangleAlert': ('<path fill-rule="evenodd" d="M10.2 3.4a2 2 0 0 1 3.6 0l8.4 15.4a2 2 0 0 1-1.8 3H3.6a2 2 0 0 1-1.8-3zM10.8 8.6h2.4l-.3 6.4h-1.8z' + round_hole(12, 17.7, 1.5) + '"/>', ''),
    'CircleAlert': ('<path fill-rule="evenodd" d="' + round_hole(12, 12, 10.2) + 'M10.7 6h2.6l-.4 8h-1.8z' + round_hole(12, 16.8, 1.6) + '"/>', ''),
    'CircleHelp': (cut_out(TACTILE_CIRCLE, '<path d="M9 9.2a3 3 0 1 1 4.6 2.5c-1 .7-1.6 1.2-1.6 2.3" fill="none" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.5" stroke="none"/>', 'help'), ''),
    'Info': ('<path fill-rule="evenodd" d="' + round_hole(12, 12, 10.2) + 'M10.8 10.4h2.4v7.2h-2.4z' + round_hole(12, 7.2, 1.6) + '"/>', ''),
    'ListFilter': (thick('M3.4 6h17.2M6.8 12h10.4M10 18h4', 3.4), ''),
    'LayoutGrid': (''.join(f'<rect x="{x}" y="{y}" width="8.4" height="8.4" rx="2.2"/>' for x, y in ((2.6, 2.6), (13, 2.6), (2.6, 13), (13, 13))), ''),
    'X': (thick('M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4', 4.2), ''),
    'Check': (thick('M4.6 12.6l5 5L19.4 6.8', 4.4), ''),
    'Plus': (thick('M12 4.4v15.2M4.4 12h15.2', 4.4), ''),
    'Pause': ('<rect x="5" y="3" width="5.4" height="18" rx="1.8"/><rect x="13.6" y="3" width="5.4" height="18" rx="1.8"/>',
              '<path d="M6.8 5.6v4M15.4 5.6v4" stroke="#fff" stroke-opacity=".55" stroke-width="1.4" stroke-linecap="round"/>'),
    'Timer': (cut_out('<circle cx="12" cy="14" r="8.4"/>', '<path d="M12 14l2.6-3.4" stroke-width="2.4" stroke-linecap="round" fill="none"/>', 'timer') + '<rect x="8.8" y="1.4" width="6.4" height="2.8" rx="1.4"/>', ''),
    'Save': ('<path fill-rule="evenodd" d="M5 2.6h10.6a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2.4 2.4 0 0 1-2.4 2.4H5A2.4 2.4 0 0 1 2.6 19V5A2.4 2.4 0 0 1 5 2.6zM7.6 5.2h6v3.2h-6zM7 14h10v5H7z"/>', ''),
    'ExternalLink': (thick('M10.4 5.4H6a1.6 1.6 0 0 0-1.6 1.6v11A1.6 1.6 0 0 0 6 19.6h11a1.6 1.6 0 0 0 1.6-1.6v-4.4', 3) + thick('M11.6 12.4l8-8M14.4 4h5.6v5.6', 3), ''),
    'ChartBar': (thick('M3.6 3.4v15.6a1.4 1.4 0 0 0 1.4 1.4h15.4', 2.8) + '<rect x="7.6" y="5" width="5.4" height="3.4" rx="1.2"/><rect x="7.6" y="10" width="12.4" height="3.4" rx="1.2"/><rect x="7.6" y="15" width="8.6" height="3.4" rx="1.2"/>', ''),
    'Gamepad2': ('<path fill-rule="evenodd" d="M7 6.4h10c2.6 0 4.2 1.6 4.8 4l1 5c.5 2.6-2.6 4-4.4 2.2l-2.2-2.2H7.8l-2.2 2.2C3.8 19.4.7 18 1.2 15.4l1-5c.6-2.4 2.2-4 4.8-4zM7.4 9h1.8v1.8H11v1.8H9.2v1.8H7.4v-1.8H5.6v-1.8h1.8z' + round_hole(15, 12.8, 1.2) + round_hole(17.6, 10.2, 1.2) + '"/>', ''),
    'Languages': (thick('M3.4 5.4H13M8.2 3v2.4M11 5.4c-.6 3.4-2.8 7-6.8 9.4M5.6 9.2c1 2.4 3.2 4.6 6 5.6', 2.6) + thick('M12.8 21.4l4.2-10.6 4.2 10.6M14.4 18h5.2', 2.8), ''),
    'Database': ('<ellipse cx="12" cy="5.4" rx="9" ry="3.6"/><path id="band" d="M3 8.6v2.8c0 2 4 3.6 9 3.6s9-1.6 9-3.6V8.6c-1.6 1.8-5 2.8-9 2.8S4.6 10.4 3 8.6z"/><path transform="translate(0 6.2)" d="M3 8.6v2.8c0 2 4 3.6 9 3.6s9-1.6 9-3.6V8.6c-1.6 1.8-5 2.8-9 2.8S4.6 10.4 3 8.6z"/>', ''),
    'Trash2': (thick('M3.4 6.2h17.2', 3) + thick('M9 5V3.4h6V5', 2) + '<path fill-rule="evenodd" d="M5.2 8.8h13.6l-1.1 11.2a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8zM9.4 11.4h1.6v7H9.4zM13 11.4h1.6v7H13z"/>', ''),
    'Palette': ('<path fill-rule="evenodd" d="M12 2.4C6.4 2.4 2 6.6 2 12s4.4 9.6 9.8 9.6c1.6 0 2.4-1.2 2.4-2.4 0-.8-.4-1.4-.4-2 0-1.2 1-2 2.2-2h2.2c2.4 0 3.8-1.6 3.8-3.8C22 6 17.6 2.4 12 2.4z' + round_hole(7.6, 10.8, 1.5) + round_hole(11, 6.8, 1.5) + round_hole(15.8, 7.4, 1.5) + round_hole(18, 11.4, 1.4) + '"/>', ''),
    'Shapes': ('<path d="M12 2.6l4.6 7.8H7.4z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><rect x="2.8" y="13" width="8.4" height="8.4" rx="1.8"/><circle cx="17.2" cy="17.2" r="4.4"/>', ''),
    'SunMoon': ('<path d="M8.4 8.4A7.4 7.4 0 1 0 15.6 15.6c-3.6 1-7-1.4-7.6-4.4-.2-1 0-2 .4-2.8z"/>' + thick('M12 8a4 4 0 0 1 4 4', 2.4) + thick('M12 2.4v2M19 5l-1.4 1.4M19.6 12h2', 2.6), ''),
    'Smartphone': ('<path fill-rule="evenodd" d="M8.2 1.8h7.6A3.2 3.2 0 0 1 19 5v14a3.2 3.2 0 0 1-3.2 3.2H8.2A3.2 3.2 0 0 1 5 19V5a3.2 3.2 0 0 1 3.2-3.2zM10 17.6h4v1.8h-4z"/>',
                   '<path d="M8 5.4v6" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"/>'),
    'Crosshair': ('<circle cx="12" cy="12" r="7.4" fill="none" stroke="currentColor" stroke-width="3"/>' + thick('M12 1.8v5M12 17.2v5M1.8 12h5M17.2 12h5', 3.2), ''),
    'Hash': (thick('M4 9h16.6M3.4 15h16.6M10.4 3.4L8.2 20.6M15.8 3.4l-2.2 17.2', 3.2), ''),
}

CYBER = {
    'ChevronRight': 'M8 3.6l8.4 8.4L8 20.4M3.4 12h6.4',
    'PencilLine': CYBER_PENCIL + 'M13 21.2h8',
    'StickyNote': 'M3.6 3.6h16.8v10.6L14 20.4H3.6zM14 20.4v-6.2h6.4',
    'Highlighter': 'M14.4 3.4l6.2 6.2-8 8-6.2-6.2zM6.4 11.4l-3 9.2 9.2-3M13 21.2h8',
    'RotateCcw': CYBER_REWIND,
    'History': CYBER_REWIND + 'M12 7.6v5l3.6 2',
    'Sparkles': 'M11 2.8l2.4 5.8 5.8 2.4-5.8 2.4L11 19.2l-2.4-5.8L2.8 11l5.8-2.4zM19.4 2.8v4.4M17.2 5h4.4M5 18.2v3.2M3.4 19.8h3.2',
    'Wand2': 'M3.2 19l11.4-11.4 2.4 2.4L5.6 21.4zM19 2.6v4M17 4.6h4M8.6 2.8v3M7.1 4.3h3M19.6 14.6v3M18.1 16.1h3',
    'ScanSearch': 'M3.4 8V3.4H8M16 3.4h4.6V8M20.6 16v4.6H16M8 20.6H3.4V16M9.2 7.6h4.4l1.6 1.6v4.4l-1.6 1.6H9.2l-1.6-1.6V9.2zM14.8 14.8l2.4 2.4',
    'Eye': 'M1.8 12L7 6h10l5.2 6L17 18H7zM12 8.6l3.4 3.4-3.4 3.4L8.6 12z',
    'EyeOff': 'M1.8 12L7 6h10l5.2 6L17 18H7zM12 8.6l3.4 3.4-3.4 3.4L8.6 12zM3.4 3.4l17.2 17.2',
    'TriangleAlert': 'M12 2.8l10 18H2zM12 9v6M12 16.8v1.8',
    'CircleAlert': OUTLINE_OCTAGON + 'M12 7v7M12 15.6v1.8',
    'CircleHelp': OUTLINE_OCTAGON + 'M9 9.6V7.6h6v4l-3 1.6v1.2M12 15.8v1.8',
    'Info': OUTLINE_OCTAGON + 'M12 6.6v1.8M12 10.4v7',
    'ListFilter': 'M3 6h18M6.4 12h11.2M9.8 18h4.4',
    'LayoutGrid': 'M3 3h5l2 2v5H5l-2-2zM14 5l2-2h5v5l-2 2h-5zM5 14h5v5l-2 2H3v-5zM14 14h5l2 2v5h-5l-2-2z',
    'X': 'M4.6 4.6l14.8 14.8M19.4 4.6L4.6 19.4',
    'Check': 'M3.6 12.4l5.6 5.6L20.4 6.4',
    'Plus': 'M12 3.6v16.8M3.6 12h16.8',
    'Pause': 'M5 3.4h5v17.2H5zM14 3.4h5v17.2h-5z',
    'Timer': 'M9 2h6M12 2v3.4M8.4 5.4h7.2l4.2 4.2v7.2L15.6 21H8.4l-4.2-4.2V9.6zM12 8.8v4.6l3 2',
    'Save': 'M3.4 3.4h13l4.2 4.2v13H3.4zM7.4 3.4v5.2h7.2V3.4M7 20.6v-7.4h10v7.4',
    'ExternalLink': 'M10.4 5.2H4.4v14.4h14.4v-6M11 13l9-9M14 3.6h6.4V10',
    'ChartBar': 'M3.4 3v17.6H21M7.4 6.6h4M7.4 11.4h12M7.4 16.2h8',
    'Gamepad2': 'M6.4 6.6h11.2l3.8 3.8 1.2 7.2-2.4 2.4-4-3.6H7.8l-4 3.6-2.4-2.4 1.2-7.2zM6 11.6h4M8 9.6v4M14.4 13h1.8M17 10h1.8',
    'Languages': 'M3.4 5.4H13M8.2 3v2.4M11 5.4L9 10.6 4.4 15M5.6 9.4L8.8 13l3.2 2M12.8 21.4L17 10.6l4.2 10.8M14.4 17.6h5.2',
    'Database': 'M3.4 5.2L7 2.6h10l3.6 2.6V19L17 21.6H7L3.4 19zM3.4 5.2L7 7.8h10l3.6-2.6M3.4 12L7 14.6h10l3.6-2.6',
    'Trash2': 'M3 6.2h18M8.6 6.2V2.8h6.8v3.4M5.2 6.2l1.2 15h11.2l1.2-15M10 10.6v6.6M14 10.6v6.6',
    'Palette': 'M8 2.6h8l5.4 5.4v5.2l-2.6 2.6h-4.4l-1.4 1.4 1 3.4-1.4 1.4H8L2.6 16V8zM7.4 9h1.8M11 6h1.8M15 6.6h1.8M17.4 10.6h1.8',
    'Shapes': 'M12 2.4l5 8H7zM3 13.4h8v8H3zM14.4 13.4h4.8l2.4 2.4v3.2l-2.4 2.4h-4.8l-1.8-1.8v-4.8z',
    'SunMoon': 'M8.4 8.4L4 11v6l3 3.6h6l3-4.4-5 .6-3-3v-5zM12 8h2l2 2v2M12 2.4v2.4M19 5l-1.6 1.6M19.4 12h2.4',
    'Smartphone': 'M7 2h10l2 2v16l-2 2H7l-2-2V4zM10.6 18.4h2.8',
    'Crosshair': 'M8.6 3.6h6.8l5 5v6.8l-5 5H8.6l-5-5V8.6zM12 1.4v5.2M12 17.4v5.2M1.4 12h5.2M17.4 12h5.2',
    'Hash': 'M3.6 9h17M3 15h17M10.6 3L8 21M16 3l-2.6 18',
}

# Construction marks stand outside the drawing or run through its gaps, never across what the icon says
TICKS = 'M12 .4v2.4M12 21.2v2.4M.4 12h2.4M21.2 12h2.4'
REGISTRATION = 'M2 2h3M2 2v3M22 2h-3M22 2v3M2 22h3M2 22v-3M22 22h-3M22 22v-3'
BLUEPRINT = {
    'ChevronRight': 'M16 1.8v5M16 17.2v5', 'StickyNote': 'M3 22.8h18', 'Highlighter': 'M2 22.8h20', 'RotateCcw': TICKS, 'History': TICKS,
    'Sparkles': 'M11 .4v2M11 20v3M.4 11h2M19.6 11h3', 'Wand2': 'M1 23l1.6-1.6', 'ScanSearch': TICKS, 'Eye': 'M12 1.6v2.4M12 20v2.4', 'EyeOff': 'M12 1.6v2.4M12 20v2.4',
    'TriangleAlert': 'M12 .2v2M.6 22.6h22.8', 'CircleAlert': TICKS, 'CircleHelp': TICKS, 'Info': TICKS, 'ListFilter': 'M3 22.6h18',
    'LayoutGrid': 'M12 .4v23.2M.4 12h23.2', 'X': REGISTRATION, 'Check': 'M1.6 22.8h20.8', 'Plus': REGISTRATION, 'Pause': 'M12 1.4v21.2', 'Timer': 'M12 .2v1.4M12 22.4v1.4M1.8 14h2M20.2 14h2', 'Save': 'M3 22.8h18',
    'ExternalLink': 'M22.8 1.2l-1.4 1.4', 'ChartBar': 'M1 20.6h1.6', 'Gamepad2': 'M12 2.6v2.4M12 19v2.4', 'Languages': 'M2 22.8h20', 'Database': 'M12 .2v1.6M12 22.2v1.6', 'Trash2': 'M12 .2v1.4M12 22.4v1.4', 'Palette': TICKS,
    'Shapes': 'M.4 12h23.2', 'SunMoon': 'M12 .2v1.6M12 22.2v1.6', 'Smartphone': 'M12 .2v1.4M12 22.4v1.4',
}
AURORA_GLASS = {'StickyNote', 'Sparkles', 'Eye', 'TriangleAlert', 'CircleAlert', 'CircleHelp', 'Info', 'LayoutGrid', 'Pause', 'Timer', 'Save', 'Gamepad2', 'Database', 'Trash2', 'Palette', 'Shapes', 'Smartphone', 'Crosshair', 'PencilLine', 'Highlighter'}

PIXEL_NEW = {
    'TriangleAlert': ['...##...', '...##...', '..#..#..', '..#..#..', '.##..##.', '.######.', '###..###', '########'],
    'Info': ['..####..', '.##..##.', '########', '##...###', '###..###', '###..###', '.##..##.', '..####..'],
    'Palette': ['..####..', '.######.', '##.##.##', '########', '##.#####', '#######.', '.####...', '..###...'],
    'Sparkles': ['...#..#.', '...#.###', '..###.#.', '#######.', '..###...', '...#....', '...#..#.', '......#.'],
    'Gamepad2': ['........', '.######.', '##.###.#', '#...#.##', '##.#####', '########', '###..###', '##....##'],
    'Languages': ['..#.....', '#####...', '.#.#....', '..#..##.', '.#.##..#', '#...####', '....#..#', '....#..#'],
    'Check': ['.......#', '......##', '#....##.', '##..##..', '.####...', '..##....', '........', '........'],
    'CircleAlert': ['..####..', '.##..##.', '###..###', '###..###', '########', '###..###', '.######.', '..####..'],
    'CircleHelp': ['..####..', '.#....#.', '####..##', '###..###', '###..###', '########', '.##..##.', '..####..'],
    'Save': ['######..', '#.##.##.', '#.##..##', '#......#', '#.####.#', '#.####.#', '#.####.#', '########'],
    'Shapes': ['...##...', '..####..', '.######.', '........', '###..##.', '###.####', '###.####', '###..##.'],
    'SunMoon': ['....#..#', '.##.....', '###.##..', '##...##.', '##.....#', '###...##', '.######.', '..####..'],
}
PIXEL_NAMES = {'ChevronRight': 'chevron', 'Timer': 'clock', 'Gamepad2': 'gamepad', 'Info': 'info', 'Languages': 'language', 'Palette': 'palette', 'Plus': 'plus', 'ChartBar': 'stats', 'Wand2': 'wand'}
PIXEL_ROW_NAMES = {'RotateCcw': 'rotate', 'History': 'history', 'Eye': 'eye', 'EyeOff': 'eyeoff', 'Sparkles': 'sparkles', 'ScanSearch': 'scan', 'ListFilter': 'filter', 'PencilLine': 'penline', 'Pause': 'pause', 'X': 'x',
                   'LayoutGrid': 'grid', 'StickyNote': 'note', 'TriangleAlert': 'alert', 'Trash2': 'trash', 'Smartphone': 'phone', 'Highlighter': 'highlighter', 'Crosshair': 'crosshair', 'Hash': 'hash',
                   'ExternalLink': 'external', 'Database': 'database'}


def pixel_all(name):
    if name in SETTLED:
        return pixel(SETTLED[name])
    if name in PIXEL_NEW:
        icon = pixel_icon(PIXEL_NEW[name])
    elif name in PIXEL_ROW_NAMES:
        icon = pixel_icon(PIXEL_ROWS[PIXEL_ROW_NAMES[name]])
    else:
        icon = PARTS['Pixel']['icons'][PIXEL_NAMES[name]]
    body = icon[icon.index('>') + 1:icon.rindex('</svg>')]
    return f'<svg viewBox="0 0 8 8" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">{body}</svg>'


def tactile_all(name):
    if name in SETTLED:
        return tactile(SETTLED[name])
    shape, highlight = TACTILE[name]
    # A mask's id may only be defined once, so the drop shadow leaves it out and repeats the shape it cut
    shadow = re.sub(r'<mask .*?</mask>', '', shape, flags=re.S)
    return svg(f'<g fill="currentColor"><g transform="translate(0 1.3)" opacity=".28">{shadow}</g>{shape}{highlight}</g>')


def cyber_all(name):
    if name in SETTLED:
        return cyber(SETTLED[name])
    base.CYBER_SHAPES[name] = CYBER[name]
    return cyber(name)


def hand_all(hand, name):
    key = SETTLED.get(name, name)
    return hand(key)


def ink_all(name):
    if name == 'Pencil':
        return ink_brush()
    if name == 'Lightbulb':
        return ink('lantern')
    if name == 'PencilLine':
        line = base.brush_outline(base.resample([(12.6, 21), (21.2, 21)]), 2.2, base.random.Random('inkline'))
        return ink_brush().replace('</g></svg>', f'<path d="{line}"/></g></svg>')
    if name == 'Pause':
        return svg(f'<path fill="currentColor" d="{INK_PAUSE}"/>')
    return hand_all(ink, name)


def chalk_all(name):
    if name == 'Pencil':
        return chalk('chalkstick')
    if name == 'PencilLine':
        SKELETONS['chalk:line'] = CHALK_LINE
        return chalk('chalk:line')
    if name == 'Eraser':
        return chalk('duster')
    return hand_all(chalk, name)


def blueprint_all(name):
    if name == 'Pencil':
        return blueprint_pen()
    if name == 'PencilLine':
        return blueprint_pen().replace('<path d="M5 21.8v-1.6M9 21.8v-1.6M13 21.8v-1.6M17 21.8v-1.6M21 21.8v-1.6" stroke-width=".7"/>', '')
    if name in SETTLED:
        # Back reads cleanest with the marks either side of it alone, like its pair
        base.BLUEPRINT_MARKS['back'] = 'M8 1.8v5M8 17.2v5'
        return blueprint(SETTLED[name], name)
    base.BLUEPRINT_MARKS[name] = BLUEPRINT.get(name, '')
    return blueprint(name, name)


def aurora_all(name):
    if name in SETTLED:
        return aurora(SETTLED[name], name)
    if name in AURORA_GLASS:
        base.AURORA_FILL.add(name)
    return aurora(name, name)


STYLES = [
    ('極簡', {'bg': '#F5F4F1', 'tile': '#FFFFFF', 'fg': '#1A1918', 'sub': '#555452', 'icon': '#1A1918'}, lambda name: minimal(SETTLED[name]) if name in SETTLED else svg(f'<g stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{LUCIDE[name]}</g>'), {}),
    ('實體方塊', {'bg': '#EBE7E0', 'tile': '#FCFBF8', 'fg': '#2A2724', 'sub': '#5B554D', 'icon': '#1F5C3A'}, tactile_all, {}),
    ('紙本筆記', {'bg': '#F4EDE0', 'tile': '#FBF7EF', 'fg': '#2F2C35', 'sub': '#5A5560', 'icon': '#2B4A7A'}, lambda name: hand_all(paper, name), {}),
    ('8-bit', {'bg': '#9BBC0F', 'tile': '#8BAC0F', 'fg': '#0F380F', 'sub': '#0F380F', 'icon': '#0F380F'}, pixel_all, {}),
    ('賽博龐克', {'bg': '#07070D', 'tile': '#0E0F1C', 'fg': '#E6F6FF', 'sub': '#B4C6D2', 'icon': '#FF2BD6'}, cyber_all, {'Eraser': '刪除鍵'}),
    ('水墨', {'bg': '#F2ECDF', 'tile': '#FBF7EE', 'fg': '#1E1B16', 'sub': '#544E44', 'icon': '#1E1B16'}, ink_all, {'Pencil': '毛筆', 'PencilLine': '毛筆', 'Lightbulb': '燈籠'}),
    ('黑板', {'bg': '#2E4B3C', 'tile': '#30503F', 'fg': '#F4F1E8', 'sub': '#D6D8CC', 'icon': '#F4F1E8'}, chalk_all, {'Pencil': '粉筆', 'PencilLine': '粉筆', 'Eraser': '板擦'}),
    ('藍圖', {'bg': '#123F78', 'tile': '#1B477D', 'fg': '#F2F7FF', 'sub': '#D3E0F2', 'icon': '#F2F7FF'}, blueprint_all, {'Pencil': '製圖筆', 'PencilLine': '製圖筆'}),
    ('極光', {'bg': '#060914', 'tile': '#0E1226', 'fg': '#F2F5FF', 'sub': '#B9C1DA', 'icon': '#A897FF'}, aurora_all, {}),
]


def cell(name, smallest, colors, draw, swaps):
    icon = draw(name)
    # A mask's id must be unique on the page, and each icon appears at two sizes
    small = re.sub(r'tactile-([a-z]+)', r'tactile-\1-small', icon)
    # Construction marks only hold up from 22px; the app's smaller places get the drawing alone
    tiny = without_marks(small) if smallest <= 20 else small
    swap = swaps.get(name, '')
    note = f'<small style="color:{colors["sub"]}">{swap}</small>' if swap else ''
    return (f'<td style="background:{colors["bg"]}"><div class="c" style="background:{colors["tile"]};color:{colors["icon"]}">'
            f'<div class="s">{sized(icon, 40)}{sized(tiny, smallest)}</div>{note}</div></td>')


def icon_row(name, uses):
    smallest = min(size for _, size in uses)
    cells = ''.join(cell(name, smallest, colors, draw, swaps) for _, colors, draw, swaps in STYLES)
    return f'<tr><th scope="row"><b>{name}</b><span>{uses[0][0].split("・")[-1]}</span><i>{smallest}px</i></th>{cells}</tr>'


CSS = '''
body{margin:0}
*{box-sizing:border-box}
.page{width:%dpx;background:#F5F4F1;color:#1A1918;font-family:'Noto Sans TC',-apple-system,'PingFang TC',system-ui,sans-serif;padding:48px 40px;display:flex;flex-direction:column;gap:20px}
.kicker{margin:0 0 8px;font:500 13px/1 'IBM Plex Mono',monospace;letter-spacing:.08em;color:#555452}
h1{margin:0 0 10px;font-size:40px;line-height:1.15;font-weight:700}
.intro{margin:0;font-size:16px;line-height:1.6;color:#555452;max-width:900px}
table{width:100%%;border-collapse:separate;border-spacing:0;table-layout:fixed}
thead th{padding:10px 4px;font-size:14px;font-weight:700;text-align:center}
thead th:first-child{width:128px}
tbody.group th[colspan]{padding:22px 0 8px;text-align:left;font-size:18px;font-weight:700}
th[scope=row]{padding:4px 8px 4px 0;text-align:left;font-weight:400;vertical-align:middle}
th[scope=row] b{display:block;font:500 12px/1.3 'IBM Plex Mono',monospace;overflow-wrap:anywhere}
th[scope=row] span{display:block;font-size:12px;line-height:1.35;color:#555452}
th[scope=row] i{display:block;font:500 12px/1.3 'IBM Plex Mono',monospace;font-style:normal;color:#555452}
td{padding:3px}
.c{position:relative;height:74px;border-radius:10px;display:flex;align-items:center;justify-content:center}
.s{display:flex;align-items:center;justify-content:center;gap:9px}
.c small{position:absolute;left:0;right:0;bottom:2px;text-align:center;font-size:12px;line-height:1.1;font-weight:700}
''' % WIDTH


def build():
    heads = '<th></th>' + ''.join(f'<th scope="col" style="background:{colors["bg"]};color:{colors["fg"]}">{name}</th>' for name, colors, _, _ in STYLES)
    groups = ''
    for title, icons in GROUPS:
        rows = ''.join(icon_row(name, uses) for name, uses in icons)
        groups += f'<tbody class="group"><tr><th colspan="10">{title}</th></tr>{rows}</tbody>'
    return f'''<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<title>Icon 全部風格</title>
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
<header><p class="kicker">ICONS · ALL · 43 × 9</p><h1>43 個 Icon，九種風格</h1><p class="intro">橫看比同一個 Icon，直看比同一個風格是否一致。每格左邊 40px，右邊是這個 Icon 實際最小的尺寸（標在最左欄）。</p></header>
<table><thead><tr>{heads}</tr></thead>{groups}</table>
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
    path = os.path.join(HERE, 'out/project/IconsAll.dc.html')
    source = build()
    open(path, 'w').write(source)
    print(path, len(source), 'bytes')
