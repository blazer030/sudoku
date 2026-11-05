# Live boards of the floating digit pad, one per style: each starts from that style's group board, for its phone,
# board and keys, and swaps the group effect for a playable board and the pad as the app draws it.
# Run: python3 padboards.py <project dir> <path to the app's floating-pad-grid.svg>
import base64
import json
import re
import sys

PROJECT = sys.argv[1]
INK_GRID = sys.argv[2]

CELL_DEFAULT = 39
MINIMUM_KEY = 36
BASE_ROWS = 3.6
BASE_COLUMNS = 3
BOARD_SIZE = 9
NOTE_STEP = 27


def place_along(position, length):
    overflow_after = position + 1 + length - BOARD_SIZE
    if overflow_after <= 0:
        return position + 1
    overflow_before = length - position
    if overflow_before <= 0 or overflow_before < overflow_after:
        return position - length
    return position + 1


COMMON_CSS = f'''
.boardwrap{{z-index:2}}
.nts{{position:absolute;inset:1px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));z-index:2;font-family:var(--font-num);font-size:10px;font-weight:500;line-height:1;color:var(--fg2)}}
.nts i{{display:flex;align-items:center;justify-content:center;font-style:normal}}
.ctl.on{{color:var(--primary)}}
.cell.sel .nts{{color:inherit}}
.art.note .pad .key.dk .kd{{display:block;transition:transform 300ms ease-out}}
{''.join(f".art.note .pad .key.dk:nth-child({digit}) .kd{{transform:translate({((digit - 1) % 3 - 1) * 15}px,{((digit - 1) // 3 - 1) * 15}px)}}" for digit in range(1, 10))}
@keyframes fpad-in{{from{{opacity:0;transform:scale(.92)}}}}
.fpad{{position:absolute;z-index:30;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr)) minmax(0,.6fr);padding:var(--fp-pad,2px);padding-bottom:var(--fp-pad-bottom,var(--fp-pad,2px));gap:var(--fp-gap,2px);background:var(--card);border:1px solid var(--primary);border-radius:12px;box-shadow:0 -4px 24px rgba(0,0,0,.125);animation:fpad-in 140ms ease-out}}
.fpad .fk{{container-type:inline-size;display:flex;flex-direction:row;align-items:center;justify-content:center;width:auto;height:auto;min-width:0;min-height:0;margin:0;background:var(--bg);color:var(--fg);border:0;border-radius:8px;box-shadow:none;font-family:var(--font-key);font-size:20px;font-weight:600;line-height:1;cursor:pointer;backdrop-filter:none;-webkit-backdrop-filter:none}}
.fpad .fk.on{{background:var(--primary);color:var(--on-primary)}}
.fpad .fk[disabled],.fpad .fe[disabled]{{opacity:.4;cursor:default}}
.fpad .fg{{display:inline-block;font-size:calc(20px * var(--fp-scale,1));transition:transform 300ms ease-out}}
.fpad.note .fg{{font-size:calc(max(12px,32cqw) * var(--fp-scale,1))}}
{''.join(f".fpad.note .k{digit} > .fg{{transform:translate({((digit - 1) % 3 - 1) * NOTE_STEP}cqw,{((digit - 1) // 3 - 1) * NOTE_STEP}cqw)}}" for digit in range(1, 10))}
.fpad .fe{{grid-column:span 3;container-type:normal;gap:4px;font-family:var(--font-body);font-size:11px;font-weight:500}}
.fpad .fe svg{{width:14px;height:14px}}
.fpad .fe .kl{{font-size:11px}}
'''

CORNERS_IN = lambda amount: ''.join(
    f".fpad.note .k{digit} > .fg{{translate:{x}cqw {y}cqw}}"
    for digit, x, y in [(1, amount, amount), (3, -amount, amount), (7, amount, -amount), (9, -amount, -amount)]
)

STYLES = {
    'Minimal': dict(title='極簡動態', padding=2, bottom=2, gap=2, css='''
.fpad{box-shadow:0 2px 6px rgba(26,25,24,.24),0 14px 32px rgba(26,25,24,.42)}
.m-dark .fpad{box-shadow:0 2px 8px rgba(0,0,0,.6),0 16px 36px rgba(0,0,0,.85)}
'''),
    'Tactile': dict(title='實體方塊', padding=4, bottom=4, gap=4, css='''
.fpad{--fp-pad:4px;--fp-gap:4px;border-color:var(--edge);box-shadow:inset 0 1px 0 var(--lit),0 3px 0 var(--edge),0 14px 28px rgba(42,39,36,.3)}
.m-dark .fpad{border-color:color-mix(in srgb,var(--fg) 30%,var(--card));box-shadow:inset 0 1px 0 var(--lit),0 3px 0 var(--edge),0 16px 32px rgba(0,0,0,.65)}
.fpad .fk{box-shadow:inset 0 1px 0 var(--lit),0 2px 0 var(--edge)}
.ctl.on{background:var(--primary);color:var(--on-primary);box-shadow:inset 0 2px 0 var(--edge-p)}
'''),
    'Paper': dict(title='紙本筆記', padding=3, bottom=3, gap=3, css='''
.fpad{--fp-pad:3px;--fp-gap:3px;--fp-scale:1.25;border-color:var(--fg2);border-radius:4px;background-color:var(--bg);background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 15px,var(--rule) 15px,var(--rule) 16px),var(--grain);background-size:auto,9px 9px;box-shadow:3px 4px 0 color-mix(in srgb,var(--fg2) 35%,transparent)}
.fpad .fk{border-radius:3px;font-weight:700}
.fpad .fk:not(.on){background:transparent;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--primary) 50%,transparent)}
'''),
    'Pixel': dict(title='8-bit 電玩', padding=2, bottom=2, gap=2, css='''
.fpad{border-color:var(--fg);border-radius:0;background:var(--fg);box-shadow:0 0 0 1px var(--fg),4px 4px 0 1px color-mix(in srgb,var(--fg) 45%,transparent)}
.fpad .fk{background:var(--s3);border-radius:0;font-weight:400}
.fpad .fk.on{background:var(--primary)}
.fpad .fk[disabled],.fpad .fe[disabled]{opacity:1;color:var(--s1)}
.fpad .fg{font-size:15px}
.fpad.note .fg{font-size:10px}
.fpad .fg{transition-timing-function:steps(3,end)}
.ctl.on{background:var(--primary);color:var(--on-primary)}
'''),
    'Cyber': dict(title='賽博龐克', padding=4, bottom=4, gap=3, left=2, top=2, css='''
.fpad{--fp-pad:4px;--fp-gap:3px;--cut:7px;--edgex:var(--primary);--fill:var(--panel);isolation:isolate;background:transparent;border-color:transparent;border-radius:0;box-shadow:none;filter:drop-shadow(0 0 6px color-mix(in srgb,var(--primary) 55%,transparent))}
.fpad::before{content:'';position:absolute;inset:-1px;z-index:-1;background:var(--edgex);clip-path:polygon(var(--cut) 0,100% 0,100% calc(100% - var(--cut)),calc(100% - var(--cut)) 100%,0 100%,0 var(--cut))}
.fpad::after{content:'';position:absolute;inset:0;z-index:-1;background:var(--fill);clip-path:polygon(calc(var(--cut) - .5px) 0,100% 0,100% calc(100% - calc(var(--cut) - .5px)),calc(100% - calc(var(--cut) - .5px)) 100%,0 100%,0 calc(var(--cut) - .5px))}
.fpad .fk{--cut:5px;background:transparent;border-radius:0;box-shadow:none}
.fpad .fk.on{--edgex:var(--primary);--fill:var(--primary);background:transparent;color:var(--on-primary)}
.ctl.on{--edgex:var(--mag);--fill:var(--deep);color:var(--mag-ink)}
'''),
    'Ink': dict(title='水墨和紙', padding=4, bottom=4, gap=4, css='''
.fpad{--fp-pad:4px;--fp-gap:4px;--fp-scale:1.15;border-color:transparent;border-radius:2px;background-color:var(--bg);background-image:radial-gradient(color-mix(in srgb,var(--fg2) 24%,transparent) .7px,transparent 1.1px);background-size:6px 6px;box-shadow:0 10px 24px -6px rgba(30,27,22,.38)}
.fpad .fk{border-radius:4px 3px 5px 3px;font-weight:700}
.fpad .fk:not(.on){background:transparent}
.fpad::after{content:'';position:absolute;inset:0;pointer-events:none;background-color:var(--fg);-webkit-mask-image:url("__INK_GRID__");mask-image:url("__INK_GRID__");-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}
'''),
    'Chalk': dict(title='黑板粉筆', padding=6, bottom=6, gap=3, css='''
.fpad{--fp-pad:6px;--fp-gap:3px;border-color:var(--fg2);border-radius:var(--wob);box-shadow:0 0 0 1px var(--fg2),0 6px 16px rgba(20,35,27,.4)}
.m-dark .fpad{background:var(--bg)}
.fpad .fk{background:transparent;border-radius:var(--wob);box-shadow:inset 0 0 0 2px var(--line);font-weight:400}
.fpad .fk.on{background:color-mix(in srgb,var(--primary) 18%,transparent);color:var(--primary);box-shadow:inset 0 0 0 2px var(--primary)}
.fpad .fe{border-radius:9999px}
.fpad .fg{filter:var(--chalkf)}
.ctl.on{color:var(--primary)}
''' + CORNERS_IN(4)),
    'Blueprint': dict(title='藍圖工程', padding=2, bottom=2, gap=2, cell=36, left=22, top=18, css='''
.m-light{--acc:#B34A00}
.fpad{border-color:var(--fg);border-radius:0;box-shadow:0 0 0 .5px var(--fg),3px 3px 0 color-mix(in srgb,var(--fg) 22%,transparent);background:var(--bg)}
.fpad .fk{position:relative;background:var(--bg);border-radius:0;box-shadow:inset 0 0 0 1px var(--fg);font-weight:500}
.fpad .fk.on{background:var(--primary);color:var(--on-primary)}
.fpad .fk::before{content:'';position:absolute;inset:3px;width:auto;height:auto;border:0;--tick:var(--fg2);background-image:linear-gradient(var(--tick),var(--tick)),linear-gradient(var(--tick),var(--tick)),linear-gradient(var(--tick),var(--tick)),linear-gradient(var(--tick),var(--tick)),linear-gradient(var(--tick),var(--tick)),linear-gradient(var(--tick),var(--tick)),linear-gradient(var(--tick),var(--tick)),linear-gradient(var(--tick),var(--tick));background-repeat:no-repeat;background-size:6px 1px,1px 6px,6px 1px,1px 6px,6px 1px,1px 6px,6px 1px,1px 6px;background-position:0 0,0 0,100% 0,100% 0,0 100%,0 100%,100% 100%,100% 100%;pointer-events:none}
.fpad.note .fk::before{inset:2px;background-size:4px 1px,1px 4px,4px 1px,1px 4px,4px 1px,1px 4px,4px 1px,1px 4px}
.ctl.on{color:var(--acc)}
'''),
    'Aurora': dict(title='極光玻璃', padding=5, bottom=8, gap=2, css='''
.fpad{--fp-pad:5px;--fp-pad-bottom:8px;border-color:transparent;background:linear-gradient(var(--glass),var(--glass)),linear-gradient(var(--bg),var(--bg));box-shadow:0 0 0 1.5px color-mix(in srgb,var(--primary) 55%,transparent),0 8px 28px color-mix(in srgb,var(--primary) 32%,transparent)}
.fpad .fk{border-radius:50%;background:var(--cellbg);font-weight:500;box-shadow:inset 0 0 0 1px var(--glass-edge)}
.m-light .fpad .fk:not(.on){background:#FFFFFF;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--primary) 38%,transparent),0 1px 4px color-mix(in srgb,var(--primary) 18%,transparent)}
.fpad .fk.on{background:var(--primary);box-shadow:none}
.fpad .fe{border-radius:9999px}
''' + CORNERS_IN(5)),
}

SCENES = [
    {'id': 'empty', 'label': '空格', 'row': 4, 'column': 4, 'note': False},
    {'id': 'filled', 'label': '已填數字', 'row': 1, 'column': 2, 'note': False},
    {'id': 'notes', 'label': '筆記模式', 'row': 4, 'column': 4, 'note': True},
    {'id': 'edge', 'label': '靠近盤面邊緣', 'row': 7, 'column': 7, 'note': False},
]
SCENE_NOTES = '4-4'
SCENE_NOTE_DIGITS = [2, 5, 9]

SCRIPT = '''
const MODES = __MODES__;
const THEMES = __THEMES__;
const SCENES = __SCENES__;
const CLUES = __CLUES__;
const ENTRIES = __ENTRIES__;
const PAD_ROWS = __PAD_ROWS__;
const PAD_COLUMNS = __PAD_COLUMNS__;
const SIZE = 9;
const keyOf = (row, column) => row + '-' + column;
const boxOf = (row, column) => Math.floor(row / 3) * 3 + Math.floor(column / 3);
const startEntries = () => {
  const entries = {};
  ENTRIES.forEach((row, rowIndex) => row.forEach((digit, columnIndex) => { if (digit) entries[keyOf(rowIndex, columnIndex)] = digit; }));
  return entries;
};
const startNotes = (scene) => Object.assign({ '3-4': [1, 5, 9], '4-3': [2, 7], '5-5': [1, 7, 9], '3-3': [2, 5] }, scene.note ? { '__SCENE_NOTES__': __SCENE_NOTE_DIGITS__ } : {});
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = Object.assign({ mode: 0, theme: 0 }, this.sceneState(SCENES[0]));
  }
  sceneState(scene) {
    const entries = startEntries();
    return { scene: scene.id, selected: { row: scene.row, column: scene.column }, noteMode: scene.note, entries: entries, notes: startNotes(scene), history: [] };
  }
  remember() {
    return this.state.history.concat([{ entries: Object.assign({}, this.state.entries), notes: Object.assign({}, this.state.notes) }]);
  }
  pickCell(row, column) {
    const selected = this.state.selected;
    const same = selected && selected.row === row && selected.column === column;
    this.setState({ selected: same ? null : { row: row, column: column } });
  }
  pressDigit(digit) {
    const selected = this.state.selected;
    if (!selected || CLUES[selected.row][selected.column]) return;
    const key = keyOf(selected.row, selected.column);
    const entries = Object.assign({}, this.state.entries);
    const notes = Object.assign({}, this.state.notes);
    const history = this.remember();
    if (this.state.noteMode) {
      if (entries[key]) return;
      const current = notes[key] || [];
      notes[key] = current.indexOf(digit) >= 0 ? current.filter((item) => item !== digit) : current.concat([digit]);
      this.setState({ notes: notes, history: history });
      return;
    }
    if (entries[key] === digit) delete entries[key];
    else { entries[key] = digit; delete notes[key]; }
    this.setState({ entries: entries, notes: notes, history: history, selected: null });
  }
  erase() {
    const selected = this.state.selected;
    if (!selected) return;
    const key = keyOf(selected.row, selected.column);
    const entries = Object.assign({}, this.state.entries);
    const notes = Object.assign({}, this.state.notes);
    const history = this.remember();
    delete entries[key];
    delete notes[key];
    this.setState({ entries: entries, notes: notes, history: history, selected: null });
  }
  undo() {
    const history = this.state.history;
    if (history.length === 0) return;
    const last = history[history.length - 1];
    this.setState({ entries: last.entries, notes: last.notes, history: history.slice(0, -1) });
  }
  digitCounts() {
    const counts = Array.from({ length: 10 }, () => 0);
    for (let row = 0; row < SIZE; row++) for (let column = 0; column < SIZE; column++) {
      const digit = CLUES[row][column] || this.state.entries[keyOf(row, column)] || 0;
      if (digit) counts[digit]++;
    }
    return counts;
  }
  renderVals() {
    const state = this.state;
    const mode = MODES[state.mode] || MODES[0];
    const selected = state.selected;
    const selectedSlot = selected !== null && !CLUES[selected.row][selected.column];
    const selectedKey = selected ? keyOf(selected.row, selected.column) : '';
    const counts = this.digitCounts();
    const cells = [];
    for (let row = 0; row < SIZE; row++) for (let column = 0; column < SIZE; column++) {
      const clue = CLUES[row][column];
      const key = keyOf(row, column);
      const digit = clue || state.entries[key] || '';
      const held = !digit ? (state.notes[key] || []) : [];
      cells.push({
        cls: 'cell ' + (clue ? 'clue' : 'entry') + (key === selectedKey ? ' sel' : '') + ' r' + row + ' c' + column + ' b' + boxOf(row, column),
        label: '第 ' + (row + 1) + ' 列第 ' + (column + 1) + ' 欄：' + (digit || '空'),
        digit: digit,
        hasNotes: held.length > 0,
        notes: Array.from({ length: 9 }, (_, index) => ({ text: held.indexOf(index + 1) >= 0 ? index + 1 : '' })),
        pick: () => this.pickCell(row, column)
      });
    }
    const entry = selectedSlot ? (state.entries[selectedKey] || 0) : 0;
    const held = selectedSlot ? (state.notes[selectedKey] || []) : [];
    const keys = Array.from({ length: 9 }, (_, index) => {
      const digit = index + 1;
      const marked = state.noteMode ? held.indexOf(digit) >= 0 : entry === digit;
      return {
        digit: digit,
        cls: 'key fk k' + digit + (marked ? ' on' : ''),
        pressed: marked,
        disabled: counts[digit] >= SIZE,
        label: (state.noteMode ? '筆記 ' : '填入 ') + digit,
        press: () => this.pressDigit(digit)
      };
    });
    const bottom = {};
    for (let digit = 1; digit <= 9; digit++) bottom['k' + digit] = () => this.pressDigit(digit);
    const rowStart = selected ? PAD_ROWS[selected.row] : 0;
    const columnStart = selected ? PAD_COLUMNS[selected.column] : 0;
    return {
      rootCls: 'art ' + mode.cls + ' t' + state.theme + (state.noteMode ? ' note' : ''),
      scenes: SCENES.map((item) => ({ label: item.label, cls: 'tool' + (item.id === state.scene ? ' on' : ''), pressed: item.id === state.scene, pick: () => this.setState(this.sceneState(item)) })),
      modes: MODES.map((item, index) => ({ label: item.label, cls: index === state.mode ? 'on' : '', pressed: index === state.mode, pick: () => this.setState({ mode: index }) })),
      themes: THEMES.map((item, index) => ({ label: item.label, color: item.color, cls: 'swb' + (index === state.theme ? ' on' : ''), pressed: index === state.theme, pick: () => this.setState({ theme: index }) })),
      cells: cells,
      padOpen: selectedSlot,
      padCls: 'fpad fr' + (selected ? selected.row : 0) + ' fc' + (selected ? selected.column : 0) + (state.noteMode ? ' note' : ''),
      keys: keys,
      eraseDisabled: entry === 0 && held.length === 0,
      erase: () => this.erase(),
      undo: () => this.undo(),
      noteCls: 'ctl' + (state.noteMode ? ' on' : ''),
      notePressed: state.noteMode,
      noteLabel: state.noteMode ? '筆記 開' : '筆記',
      toggleNote: () => this.setState({ noteMode: !state.noteMode }),
      bottom: bottom,
      selectedTag: selected ? 'R' + (selected.row + 1) + 'C' + (selected.column + 1) : '--',
      blank: (event) => { if (!event.target.closest('button')) this.setState({ selected: null }); }
    };
  }
}
'''


def strip_element(html, opening):
    start = html.index(opening)
    depth = 0
    for tag in re.finditer(r'<(/?)div\b[^>]*>', html[start:]):
        depth += -1 if tag.group(1) else 1
        if depth == 0:
            return html[:start] + html[start + tag.end():]
    raise ValueError(opening)


def read_board(html):
    clues = [[0] * BOARD_SIZE for _ in range(BOARD_SIZE)]
    entries = [[0] * BOARD_SIZE for _ in range(BOARD_SIZE)]
    for kind, row, column, digit in re.findall(r'<button type="button" class="cell (clue|entry)[^"]*? r(\d) c(\d) b\d"[^>]*><span class="dg">(\d?)</span></button>', html):
        if digit:
            (clues if kind == 'clue' else entries)[int(row)][int(column)] = int(digit)
    # Mid-game: the centre box and every third of the player's digits left open, so there is room to play
    for row in range(BOARD_SIZE):
        for column in range(BOARD_SIZE):
            if 3 <= row <= 5 and 3 <= column <= 5 or (row * 2 + column) % 3 == 0 or (row, column) == (7, 7):
                entries[row][column] = 0
    return clues, entries


def build(name, config):
    html = open(f'{PROJECT}/Group{name}.dc.html').read()
    clues, entries = read_board(html)
    for scene in SCENES:
        assert clues[scene['row']][scene['column']] == 0, (name, scene)
    assert entries[1][2] != 0, name

    cell = config.get('cell', CELL_DEFAULT)
    chrome_width = config['padding'] * 2 + 2 + config['gap'] * 2
    chrome_height = config['padding'] + config['bottom'] + 2 + config['gap'] * 3
    columns = max(BASE_COLUMNS, (MINIMUM_KEY * BASE_COLUMNS + chrome_width) / cell)
    rows = max(BASE_ROWS, (MINIMUM_KEY * BASE_ROWS + chrome_height) / cell)
    pad_rows = [place_along(index, rows) for index in range(BOARD_SIZE)]
    pad_columns = [place_along(index, columns) for index in range(BOARD_SIZE)]
    left, top = config.get('left', 0), config.get('top', 0)
    placement = ''.join(f'.fr{index}{{top:{top + start * cell:.2f}px}}' for index, start in enumerate(pad_rows))
    placement += ''.join(f'.fc{index}{{left:{left + start * cell:.2f}px}}' for index, start in enumerate(pad_columns))
    size = f'.fpad{{width:{columns * cell:.2f}px;height:{rows * cell:.2f}px}}'

    css = COMMON_CSS + size + placement + config['css']
    if name == 'Ink':
        grid = base64.b64encode(open(INK_GRID, 'rb').read()).decode()
        css = css.replace('__INK_GRID__', f'data:image/svg+xml;base64,{grid}')
    html = html.replace('</style>', css + '\n</style>', 1)

    html = re.sub(r'<title>.*?</title>', f"<title>懸浮數字鍵・{config['title']}</title>", html, count=1)
    html = html.replace('aria-label="完成哪一組"', 'aria-label="看哪個狀態"').replace('list="{{groups}}" as="group"', 'list="{{scenes}}" as="scene"')
    html = html.replace('{{group.', '{{scene.')
    html = re.sub(r'<span class="tiphint">.*?</span>', '<span class="tiphint">點空格開懸浮鍵，點鍵填入<br>筆記鈕切換模式，點空白處收起</span>', html, count=1)

    html = strip_element(html, '<div class="gfx"')
    first = html.index('<button type="button" class="cell ')
    last = html.rindex('<button type="button" class="cell ')
    last_end = html.index('</button>', last) + len('</button>')
    board_cells = '<sc-for list="{{cells}}" as="cell" hint-placeholder-count="81"><button type="button" class="{{cell.cls}}" aria-label="{{cell.label}}" onClick="{{cell.pick}}"><span class="dg">{{cell.digit}}</span><sc-if value="{{cell.hasNotes}}" hint-placeholder-val="{{false}}"><span class="nts" aria-hidden="true"><sc-for list="{{cell.notes}}" as="note" hint-placeholder-count="9"><i>{{note.text}}</i></sc-for></span></sc-if></button></sc-for>'
    html = html[:first] + board_cells + html[last_end:]
    html = html.replace('CELL R5C5', 'CELL {{selectedTag}}')

    erase_button = re.search(r'<button type="button" class="key erase"[^>]*>(<svg.*?</svg>)', html, flags=re.S)
    pad = ('<sc-if value="{{padOpen}}" hint-placeholder-val="{{true}}"><div class="{{padCls}}" role="group" aria-label="懸浮數字鍵">'
           '<sc-for list="{{keys}}" as="key" hint-placeholder-count="9"><button type="button" class="{{key.cls}}" aria-pressed="{{key.pressed}}" aria-label="{{key.label}}" disabled="{{key.disabled}}" onClick="{{key.press}}"><span class="fg">{{key.digit}}</span></button></sc-for>'
           f'<button type="button" class="key fk fe" aria-label="擦除" disabled="{{{{eraseDisabled}}}}" onClick="{{{{erase}}}}">{erase_button.group(1)}<span>擦除</span></button>'
           '</div></sc-if>')
    controls = html.index('<div class="ctrls">')
    close = html.rindex('</div>', 0, controls)
    html = html[:close] + pad + '\n' + html[close:]

    html = html.replace('<div class="screen">', '<div class="screen" onClick="{{blank}}">', 1)
    html = html.replace('<button type="button" class="ctl">', '<button type="button" class="ctl" onClick="{{undo}}">', 1)
    note_button = re.search(r'<button type="button" class="ctl">((?:(?!</button>).)*?)<span class="clabel">筆記</span></button>', html, flags=re.S)
    html = html.replace(note_button.group(0), f'<button type="button" class="{{{{noteCls}}}}" aria-pressed="{{{{notePressed}}}}" onClick="{{{{toggleNote}}}}">{note_button.group(1)}<span class="clabel">{{{{noteLabel}}}}</span></button>')
    for digit in range(1, 10):
        html = html.replace(f'<button type="button" class="key dk" aria-label="{digit}">', f'<button type="button" class="key dk" aria-label="{digit}" onClick="{{{{bottom.k{digit}}}}}">', 1)
    html = html.replace('<button type="button" class="key erase"', '<button type="button" class="key erase" onClick="{{erase}}"', 1)

    modes = re.search(r'const MODES = (.*?);\n', html).group(1)
    themes = re.search(r'const THEMES = (.*?);\n', html).group(1)
    script = (SCRIPT.replace('__MODES__', modes).replace('__THEMES__', themes)
              .replace('__SCENES__', json.dumps(SCENES, ensure_ascii=False))
              .replace('__CLUES__', json.dumps(clues)).replace('__ENTRIES__', json.dumps(entries))
              .replace('__PAD_ROWS__', json.dumps(pad_rows)).replace('__PAD_COLUMNS__', json.dumps(pad_columns))
              .replace('__SCENE_NOTES__', SCENE_NOTES).replace('__SCENE_NOTE_DIGITS__', json.dumps(SCENE_NOTE_DIGITS)))
    html = re.sub(r"(<script type=\"text/x-dc\" data-dc-script data-props='[^']*'>).*?(</script>)", lambda match: match.group(1) + script + match.group(2), html, count=1, flags=re.S)
    open(f'{PROJECT}/Pad{name}.dc.html', 'w').write(html)
    print(name, f'{columns:.2f}x{rows:.2f} cells', len(html))


for style_name, style_config in STYLES.items():
    build(style_name, style_config)
