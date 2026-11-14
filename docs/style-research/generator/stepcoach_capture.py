# Turns the raw captures of the running app (one lesson board per beat, and each style's lesson screen in each language)
# into the compact data stepcoach.py reads: per step, the last beat's board with every part that changes from beat to
# beat cut out, and those parts' states; per style and language, the screen's header and panel.
# Run: python3 stepcoach_capture.py <folder of raw captures>
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = sys.argv[1]
OUT = os.path.join(HERE, 'stepcoach')
STEPS = ['xWing', 'xyChain', 'hiddenSubset']
STYLES = ['minimal', 'tactile', 'paper', 'pixel', 'cyber', 'ink', 'chalkboard', 'blueprint', 'aurora']
SCREENS = [(style, language) for style in STYLES for language in ['zh-Hant', 'en']]
# Blueprint frames its boards (axis labels, the target's callout), so its boards are captured on their own
LINKS = '@@links@@'


def without_comments(html):
    return re.sub(r'<!--.*?-->', '', html, flags=re.S)


def balanced_div(html, start):
    depth = 0
    for tag in re.finditer(r'<(/?)div\b[^>]*>', html[start:]):
        depth += -1 if tag.group(1) else 1
        if depth == 0:
            return start + tag.end()
    raise ValueError(start)


def split_board(html):
    """The board with each cell and the link overlay replaced by a slot, and what fills each slot."""
    tail = re.search(r'(<svg[^>]*step-link-overlay.*?</svg>|<!--v-if-->)(<!--v-if--></div></div>)$', html, flags=re.S)
    assert tail, html[-200:]
    parts = {'links': without_comments(tail.group(1))}
    html = html[:tail.start()] + LINKS + tail.group(2)
    # The grid is marked while it draws links, so a skin can lift digits over them
    grid = re.search(r'class="relative (has-step-links )?flex', html)
    parts['gridLinks'] = grid.group(1) or ''
    html = html[:grid.start()] + 'class="relative @@gridLinks@@flex' + html[grid.end():]
    cells = []
    for match in re.finditer(r'data-testid="lesson-cell-(\d)-(\d)"', html):
        start = html.rindex('<div', 0, match.start())
        cells.append((start, balanced_div(html, start), f'c{match.group(1)}{match.group(2)}'))
    out, position = [], 0
    for start, end, key in cells:
        out.append(html[position:start])
        out.append(f'@@{key}@@')
        parts[key] = without_comments(html[start:end])
        position = end
    out.append(html[position:])
    return without_comments(''.join(out)), parts


def split_region(region):
    """A board, or a board in its style's frame: the frame's marks (everything after the board) become one more slot."""
    if 'data-testid="board-frame"' not in region:
        return split_board(region)
    start = region.index('<div', region.index('>') + 1)
    end = balanced_div(region, start)
    shell, parts = split_board(region[start:end])
    parts['frame'] = without_comments(region[end:region.rindex('</div>')])
    return without_comments(region[:start]) + shell + '@@frame@@</div>', parts


def compact_step(step, prefix='beats'):
    beats = json.load(open(os.path.join(RAW, f'{prefix}-{step}.json')))['beats']
    shells, parts = zip(*(split_region(board) for board in beats))
    assert len(set(shells)) == 1, step
    slots = {}
    for key in parts[0]:
        states = []
        index = []
        for beat_parts in parts:
            if beat_parts[key] not in states:
                states.append(beat_parts[key])
            index.append(states.index(beat_parts[key]))
        slots[key] = dict(states=states, beatState=index)
    changing = sorted(key for key, slot in slots.items() if len(slot['states']) > 1)
    print(step, len(beats) - 1, 'beats; changing:', changing)
    return dict(shell=shells[0], slots=slots)


def compact_screen(style, language):
    capture = json.load(open(os.path.join(RAW, f'screen-{style}-{language}.json')))
    screen = capture['screen']
    board = screen.index('data-testid="board-frame"' if 'data-testid="board-frame"' in screen else 'data-testid="lesson-board"')
    board_start = screen.rindex('<div', 0, board)
    board_end = balanced_div(screen, board_start)
    header_start = screen.index('<div', screen.index('>') + 1)
    header_end = balanced_div(screen, header_start)
    panel_start = screen.index('<div', board_end)
    panel_end = balanced_div(screen, panel_start)
    return dict(root=dict(capture['html']), screenOpen=screen[:screen.index('>') + 1],
                header=without_comments(screen[header_start:header_end]), panel=without_comments(screen[panel_start:panel_end]))


os.makedirs(OUT, exist_ok=True)
for step in STEPS:
    json.dump(compact_step(step), open(os.path.join(OUT, f'board-{step}.json'), 'w'), ensure_ascii=False)
    json.dump(compact_step(step, 'beats-blueprint'), open(os.path.join(OUT, f'board-blueprint-{step}.json'), 'w'), ensure_ascii=False)
json.dump({f'{style}-{language}': compact_screen(style, language) for style, language in SCREENS},
          open(os.path.join(OUT, 'screens.json'), 'w'), ensure_ascii=False, indent=1)
