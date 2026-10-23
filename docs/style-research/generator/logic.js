
const PUZZLE = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
const SOLUTION = '534678912672195348198342567859761423426853791713924856961537284287419635345286179';
const SEEDED = { 2: 4, 10: 7, 18: 1, 21: 3, 28: 5, 40: 5, 54: 9, 70: 3, 74: 5 };
const SOLVE_ORDER = __SOLVE_ORDER__;
const STYLE = __STYLE__;
const TABS = [['home', '首頁'], ['game', '遊戲'], ['hint', '提示'], ['done', '完成'], ['stats', '統計'], ['review', '回顧'], ['walk', '演示'], ['settings', '設定']];
const BOX_SIX = [33, 34, 35, 42, 43, 44, 51, 52, 53];
const COLUMN_EIGHT = [7, 16, 25, 34, 43, 52, 61, 70, 79];
const HINT_STEPS = [
  { tag: '宮區塊摒除', text: '第 6 宮裡的 2 只能放在第 8 欄，所以第 8 欄在這一宮以外的格子都不能是 2。', scope: BOX_SIX.concat(COLUMN_EIGHT), pattern: [34, 43], emphasis: { 34: [2], 43: [2] }, eliminate: { 7: [2], 16: [2] } },
  { tag: '唯一候選數', text: '第 2 列第 8 欄只剩 4 這個候選數，所以填入 4。', scope: [], pattern: [], answer: 16, emphasis: { 16: [4] }, eliminate: {} }
];
const HINT_CELLS = [7, 16, 34, 43];
const RECENT = [
  { level: '中等', key: 'medium', when: '今天 14:05', time: '05:48', hints: 1, won: true },
  { level: '簡單', key: 'easy', when: '今天 09:12', time: '03:12', hints: 0, won: true },
  { level: '困難', key: 'hard', when: '昨天 22:30', time: '', hints: 4, won: false },
  { level: '困難', key: 'hard', when: '昨天 20:15', time: '09:41', hints: 2, won: true },
  { level: '中等', key: 'medium', when: '10/21 15:05', time: '07:02', hints: 0, won: true },
  { level: '簡單', key: 'easy', when: '10/20 08:40', time: '04:18', hints: 1, won: true }
];
const LEVELS = { easy: '簡單', medium: '中等', hard: '困難' };
const REVIEW_TAGS = { start: ['初始盤面', 'grid'], fill: ['填入', 'pencil'], erase: ['擦除', 'eraser'], note: ['筆記', 'note'], hint: ['提示', 'bulb'], undo: ['復原', 'undo'], done: ['已完成', 'trophy'] };

const place = (index) => '第 ' + (Math.floor(index / 9) + 1) + ' 列第 ' + (index % 9 + 1) + ' 欄';
const unitName = (kind, number) => '第 ' + (number + 1) + ' ' + (kind === 'row' ? '列' : kind === 'col' ? '欄' : '宮');
const unitCells = (kind, number) => {
  const cells = [];
  for (let offset = 0; offset < 9; offset++) {
    if (kind === 'row') cells.push(number * 9 + offset);
    else if (kind === 'col') cells.push(offset * 9 + number);
    else cells.push((Math.floor(number / 3) * 3 + Math.floor(offset / 3)) * 9 + (number % 3) * 3 + offset % 3);
  }
  return cells;
};
const related = (first, second) => {
  const rowA = Math.floor(first / 9), columnA = first % 9, rowB = Math.floor(second / 9), columnB = second % 9;
  return rowA === rowB || columnA === columnB ||
    (Math.floor(rowA / 3) === Math.floor(rowB / 3) && Math.floor(columnA / 3) === Math.floor(columnB / 3));
};
const candidatesOf = (values, index) => {
  if (values[index]) return [];
  const list = [];
  for (let digit = 1; digit <= 9; digit++) {
    let free = true;
    for (let other = 0; other < 81; other++) if (other !== index && values[other] === digit && related(index, other)) { free = false; break; }
    if (free) list.push(digit);
  }
  return list;
};
const puzzleValues = () => { const values = []; for (let index = 0; index < 81; index++) values.push(PUZZLE.charCodeAt(index) - 48); return values; };
const isClue = (index) => PUZZLE.charCodeAt(index) > 48;

const buildReview = () => {
  const steps = [{ kind: 'start' }];
  SOLVE_ORDER.forEach((entry, order) => {
    const cell = entry[0], digit = entry[1];
    if (order === 3) steps.push({ kind: 'note', cell: cell, value: digit });
    if (order === 8) { steps.push({ kind: 'fill', cell: cell, value: digit % 9 + 1 }); steps.push({ kind: 'erase', cell: cell }); }
    if (order === 15) { steps.push({ kind: 'hint', cell: cell, value: digit }); return; }
    if (order === 30) { steps.push({ kind: 'fill', cell: cell, value: digit % 9 + 1 }); steps.push({ kind: 'undo', cell: cell }); }
    steps.push({ kind: 'fill', cell: cell, value: digit });
  });
  steps.push({ kind: 'done' });
  return steps;
};
const REVIEW_STEPS = buildReview();

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const entries = [];
    const notes = [];
    for (let index = 0; index < 81; index++) { entries.push(0); notes.push([]); }
    Object.keys(SEEDED).forEach((key) => { entries[Number(key)] = SEEDED[key]; });
    notes[3] = [2, 6]; notes[5] = [2, 6, 8]; notes[38] = [2, 6, 9]; notes[56] = [1, 3, 7];
    const typed = [];
    for (let index = 0; index < 81; index++) typed.push(0);
    this.timer = null;
    this.state = {
      tab: 'game', mode: STYLE.defaultMode, followSystem: false, selected: 40,
      entries: entries, notes: notes, noteMode: false, history: [],
      effect: null, tick: 0, difficulty: 'medium', theme: 0, language: 'zh',
      toggles: { same: true, scope: true, flash: true, autoNotes: true, remain: true, icon: true },
      dialog: null, toast: '', hintStep: 0, reviewIndex: 12, walkPhase: 'intro', walkIndex: 0,
      typed: typed, walkSelected: null, playing: false, recentFilter: 'all'
    };
  }
  given(index) { return PUZZLE.charCodeAt(index) - 48; }
  valueAt(index) { return this.given(index) || this.state.entries[index]; }
  stopPlaying() { if (this.timer) { clearInterval(this.timer); this.timer = null; } }
  go(tab) { this.stopPlaying(); this.setState({ tab: tab, effect: null, dialog: null, toast: '', playing: false, hintStep: tab === 'hint' ? 0 : this.state.hintStep }); }
  say(message) {
    this.setState({ toast: message, dialog: null });
    setTimeout(() => { if (this.state.toast === message) this.setState({ toast: '' }); }, 1800);
  }
  remember() {
    const history = this.state.history.slice(-30);
    history.push({ entries: this.state.entries.slice(), notes: this.state.notes.map((list) => list.slice()) });
    return history;
  }
  placeDigit(digit, ignoreNoteMode, cellOverride) {
    const selected = cellOverride === undefined ? this.state.selected : cellOverride;
    if (this.given(selected)) return;
    const notes = this.state.notes.map((list) => list.slice());
    if (this.state.noteMode && !ignoreNoteMode && !this.state.entries[selected]) {
      const history = this.remember();
      const list = notes[selected];
      const position = list.indexOf(digit);
      if (position >= 0) list.splice(position, 1); else { list.push(digit); list.sort(); }
      this.setState({ notes: notes, history: history, effect: null });
      return;
    }
    const history = this.remember();
    const entries = this.state.entries.slice();
    entries[selected] = digit;
    notes[selected] = [];
    if (this.state.toggles.autoNotes) {
      for (let index = 0; index < 81; index++) {
        if (index !== selected && related(index, selected)) notes[index] = notes[index].filter((note) => note !== digit);
      }
    }
    this.setState({ entries: entries, notes: notes, history: history, selected: selected, effect: { cell: selected, kind: 'fill', ghost: '' }, tick: this.state.tick + 1 });
  }
  erase() {
    const selected = this.state.selected;
    if (this.given(selected)) return;
    const previous = this.state.entries[selected];
    if (!previous && !this.state.notes[selected].length) return;
    const history = this.remember();
    const entries = this.state.entries.slice();
    const notes = this.state.notes.map((list) => list.slice());
    entries[selected] = 0;
    notes[selected] = [];
    this.setState({ entries: entries, notes: notes, history: history, effect: { cell: selected, kind: 'erase', ghost: previous ? String(previous) : '' }, tick: this.state.tick + 1 });
  }
  undo() {
    const history = this.state.history.slice();
    const last = history.pop();
    if (!last) return;
    this.setState({ entries: last.entries, notes: last.notes, history: history, effect: null });
  }
  autoNotes() {
    const values = [];
    for (let index = 0; index < 81; index++) values.push(this.valueAt(index));
    const notes = values.map((value, index) => candidatesOf(values, index));
    this.setState({ notes: notes, history: this.remember(), dialog: null, effect: null });
  }
  fillHint() {
    this.stopPlaying();
    this.setState({ tab: 'game', dialog: null, toast: '', noteMode: false });
    this.placeDigit(4, true, 16);
  }
  togglePlay(kind) {
    if (this.timer) { this.stopPlaying(); this.setState({ playing: false }); return; }
    const key = kind === 'review' ? 'reviewIndex' : 'walkIndex';
    const last = kind === 'review' ? REVIEW_STEPS.length - 1 : SOLVE_ORDER.length;
    if (this.state[key] >= last) this.setState({ [key]: 0 });
    this.setState({ playing: true });
    this.timer = setInterval(() => {
      const next = this.state[key] + 1;
      if (next >= last) { this.stopPlaying(); this.setState({ [key]: last, playing: false }); return; }
      this.setState({ [key]: next });
    }, 450);
  }
  step(kind, delta) {
    this.stopPlaying();
    if (kind === 'hint') { this.setState({ hintStep: Math.max(0, Math.min(HINT_STEPS.length - 1, this.state.hintStep + delta)) }); return; }
    const key = kind === 'review' ? 'reviewIndex' : 'walkIndex';
    const last = kind === 'review' ? REVIEW_STEPS.length - 1 : SOLVE_ORDER.length;
    this.setState({ [key]: Math.max(0, Math.min(last, this.state[key] + delta)), playing: false });
  }
  navFor(kind, index, total) {
    const dots = [];
    if (total <= 6) for (let position = 0; position < total; position++) dots.push({ cls: position === index ? 'now' : position < index ? 'past' : '' });
    return {
      atStart: index === 0, atEnd: index === total - 1, useDots: total <= 6, useCount: total > 6, dots: dots,
      count: (index + 1) + ' / ' + total,
      prev: () => this.step(kind, -1), next: () => this.step(kind, 1)
    };
  }
  cellsFrom(spec) {
    const cells = [];
    for (let index = 0; index < 81; index++) {
      const row = Math.floor(index / 9), column = index % 9;
      const value = spec.value(index);
      const clue = spec.clue(index);
      const notes = value ? [] : spec.notes(index);
      let classes = 'cell r' + row + ' c' + column + (clue ? ' clue' : value ? ' entry' : ' empty');
      if (column === 2 || column === 5) classes += ' bx';
      if (row === 2 || row === 5) classes += ' by';
      classes += spec.extra(index, value);
      const where = place(index) + '，';
      cells.push({
        cls: classes,
        label: where + (value ? String(value) : notes.length ? '筆記 ' + notes.map((note) => note.n).join('、') : '空白'),
        digit: value ? String(value) : '',
        hasNotes: notes.length > 0,
        notes: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => {
          const found = notes.filter((note) => note.n === digit)[0];
          return { t: found ? String(digit) : '', cls: 'nt' + (found && found.cls ? ' ' + found.cls : '') };
        }),
        ghost: spec.ghost ? spec.ghost(index) : '',
        pick: spec.pick ? () => spec.pick(index) : () => {}
      });
    }
    return cells;
  }
  gameCells() {
    const state = this.state;
    const selected = state.selected;
    const highlight = state.toggles.same ? this.valueAt(selected) : 0;
    const effectClass = state.effect ? ' fx-' + state.effect.kind + '-' + (state.tick % 2 ? 'a' : 'b') : '';
    return this.cellsFrom({
      value: (index) => this.valueAt(index),
      clue: (index) => isClue(index),
      notes: (index) => state.notes[index].map((note) => ({ n: note, cls: note === highlight ? 'hl' : '' })),
      extra: (index, value) => {
        let classes = '';
        if (index === selected) classes += ' sel';
        else if (highlight && value === highlight) classes += ' same';
        else if (state.toggles.scope && related(index, selected)) classes += ' peer';
        if (state.effect && state.effect.cell === index) classes += effectClass;
        return classes;
      },
      ghost: (index) => (state.effect && state.effect.cell === index ? state.effect.ghost : ''),
      pick: (index) => this.setState({ selected: index, effect: null })
    });
  }
  hintCells() {
    const values = puzzleValues();
    Object.keys(SEEDED).forEach((key) => { values[Number(key)] = SEEDED[key]; });
    const stepIndex = this.state.hintStep;
    const current = HINT_STEPS[stepIndex];
    const removed = {};
    for (let earlier = 0; earlier < stepIndex; earlier++) {
      const eliminate = HINT_STEPS[earlier].eliminate;
      Object.keys(eliminate).forEach((key) => { removed[key] = (removed[key] || []).concat(eliminate[key]); });
    }
    return this.cellsFrom({
      value: (index) => values[index],
      clue: (index) => isClue(index),
      notes: (index) => {
        if (HINT_CELLS.indexOf(index) < 0) return [];
        const gone = removed[index] || [];
        return candidatesOf(values, index).filter((digit) => gone.indexOf(digit) < 0).map((digit) => {
          let cls = 'cand';
          if ((current.eliminate[index] || []).indexOf(digit) >= 0) cls = 'elim';
          else if ((current.emphasis[index] || []).indexOf(digit) >= 0) cls = 'emph';
          return { n: digit, cls: cls };
        });
      },
      extra: (index) => {
        if (current.answer === index) return ' hans';
        if (current.pattern.indexOf(index) >= 0) return ' hpat';
        if (current.scope.indexOf(index) >= 0) return ' hscope';
        return '';
      }
    });
  }
  solvedCells() {
    return this.cellsFrom({
      value: (index) => SOLUTION.charCodeAt(index) - 48,
      clue: (index) => isClue(index),
      notes: () => [],
      extra: () => ''
    });
  }
  reviewState() {
    const values = puzzleValues();
    const notes = {};
    const index = this.state.reviewIndex;
    for (let position = 1; position <= index; position++) {
      const step = REVIEW_STEPS[position];
      if (step.kind === 'fill' || step.kind === 'hint') { values[step.cell] = step.value; delete notes[step.cell]; }
      if (step.kind === 'erase' || step.kind === 'undo') values[step.cell] = 0;
      if (step.kind === 'note') {
        const list = notes[step.cell] || [];
        const found = list.indexOf(step.value);
        if (found >= 0) list.splice(found, 1); else list.push(step.value);
        notes[step.cell] = list;
      }
    }
    return { values: values, notes: notes, step: REVIEW_STEPS[index] };
  }
  reviewCells(view) {
    return this.cellsFrom({
      value: (index) => view.values[index],
      clue: (index) => isClue(index),
      notes: (index) => (view.notes[index] || []).map((note) => ({ n: note, cls: '' })),
      extra: (index) => (view.step.cell === index ? ' sel' : '')
    });
  }
  walkCells() {
    const state = this.state;
    if (state.walkPhase === 'solve') {
      const values = puzzleValues();
      const index = state.walkIndex;
      for (let position = 0; position < Math.min(index + 1, SOLVE_ORDER.length); position++) values[SOLVE_ORDER[position][0]] = SOLVE_ORDER[position][1];
      const current = SOLVE_ORDER[index];
      const scope = current && current[2] === 'hidden' ? unitCells(current[3], current[4]) : [];
      return this.cellsFrom({
        value: (cell) => values[cell],
        clue: (cell) => isClue(cell),
        notes: () => [],
        extra: (cell) => (current && current[0] === cell ? ' hans' : scope.indexOf(cell) >= 0 ? ' hscope' : '')
      });
    }
    const typed = state.typed;
    const selected = state.walkSelected;
    return this.cellsFrom({
      value: (cell) => typed[cell],
      clue: (cell) => typed[cell] > 0,
      notes: () => [],
      extra: (cell) => {
        if (state.walkPhase !== 'input' || selected === null) return '';
        if (cell === selected) return ' sel';
        return state.toggles.scope && related(cell, selected) ? ' peer' : '';
      },
      pick: (cell) => { if (state.walkPhase === 'input') this.setState({ walkSelected: cell }); }
    });
  }
  typeDigit(digit) {
    const selected = this.state.walkSelected;
    if (selected === null) return;
    const typed = this.state.typed.slice();
    typed[selected] = digit;
    this.setState({ typed: typed });
  }
  playPanel(kind, index, total, tag, iconKey, final, text) {
    return {
      tagCls: 'steptag' + (final ? ' final' : ''), iconCls: 'tagic k-' + iconKey, tag: tag, text: text,
      nav: this.navFor(kind, index, total),
      playing: this.state.playing, paused: !this.state.playing, playLabel: this.state.playing ? '暫停' : '播放',
      toggle: () => this.togglePlay(kind),
      percent: String(Math.round(index / (total - 1) * 100)), width: (index / (total - 1) * 100).toFixed(1) + '%'
    };
  }
  renderVals() {
    const state = this.state;
    const tab = state.tab;
    const on = (condition, base) => (base || '') + (condition ? (base ? ' on' : 'on') : '');
    const go = (target) => () => this.go(target);
    const counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (let index = 0; index < 81; index++) counts[this.valueAt(index)]++;
    const highlight = state.toggles.same ? this.valueAt(state.selected) : 0;

    let boardCells;
    let focus = state.selected;
    if (tab === 'hint') { boardCells = this.hintCells(); focus = HINT_STEPS[state.hintStep].answer === undefined ? 34 : 16; }
    else if (tab === 'done') { boardCells = this.solvedCells(); focus = -1; }
    else if (tab === 'review') { const view = this.reviewState(); boardCells = this.reviewCells(view); focus = view.step.cell === undefined ? -1 : view.step.cell; }
    else if (tab === 'walk') {
      boardCells = this.walkCells();
      focus = state.walkPhase === 'solve' ? (SOLVE_ORDER[state.walkIndex] ? SOLVE_ORDER[state.walkIndex][0] : -1) : state.walkPhase === 'input' && state.walkSelected !== null ? state.walkSelected : -1;
    }
    else boardCells = this.gameCells();
    const focusRow = Math.floor(Math.max(focus, 0) / 9), focusColumn = Math.max(focus, 0) % 9;

    const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => {
      const remain = Math.max(0, 9 - counts[digit]);
      return {
        d: String(digit), remain: String(remain),
        showBadge: state.toggles.remain && remain > 0 && !state.noteMode,
        disabled: remain === 0,
        cls: 'key' + (highlight === digit ? ' on' : '') + (remain === 0 ? ' done' : ''),
        label: (state.noteMode ? '筆記 ' : '填入 ') + digit + '，還剩 ' + remain + ' 個',
        pick: () => this.placeDigit(digit, false)
      };
    });

    const hintStep = HINT_STEPS[state.hintStep];
    const hintLast = state.hintStep === HINT_STEPS.length - 1;
    const hint = {
      tagCls: 'steptag' + (hintLast ? ' final' : ''), iconCls: 'tagic ' + (hintLast ? 'k-penline' : 'k-filter'),
      tag: hintStep.tag, text: hintStep.text, isLast: hintLast, notLast: !hintLast, digit: '4',
      nav: this.navFor('hint', state.hintStep, HINT_STEPS.length),
      close: go('game'), fill: () => this.fillHint()
    };

    const reviewStep = REVIEW_STEPS[state.reviewIndex];
    const reviewTag = REVIEW_TAGS[reviewStep.kind];
    const reviewText = {
      start: '遊戲開始時的盤面',
      fill: '在' + place(reviewStep.cell || 0) + '填入 ' + reviewStep.value,
      erase: '擦除' + place(reviewStep.cell || 0),
      note: '在' + place(reviewStep.cell || 0) + '切換筆記 ' + reviewStep.value,
      hint: '在' + place(reviewStep.cell || 0) + '揭示 ' + reviewStep.value,
      undo: '收回上一步',
      done: '所有格子都填對了'
    }[reviewStep.kind];
    const review = this.playPanel('review', state.reviewIndex, REVIEW_STEPS.length, reviewTag[0], reviewTag[1], reviewStep.kind === 'done', reviewText);

    const walkEntry = SOLVE_ORDER[state.walkIndex];
    const walkText = !walkEntry ? '解題完成，所有格子都填好了'
      : walkEntry[2] === 'naked' ? place(walkEntry[0]) + '只剩 ' + walkEntry[1] + ' 這個候選數，所以填入 ' + walkEntry[1] + '。'
      : unitName(walkEntry[3], walkEntry[4]) + '裡，' + walkEntry[1] + ' 只能放在' + place(walkEntry[0]) + '，所以填入 ' + walkEntry[1] + '。';
    const walkPanel = this.playPanel('walk', state.walkIndex, SOLVE_ORDER.length + 1,
      !walkEntry ? '已完成' : walkEntry[2] === 'naked' ? '唯一候選數' : '隱藏唯一數', !walkEntry ? 'trophy' : 'penline', true, walkText);
    const typedSelected = state.walkSelected;
    const walkDigits = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => {
      let clash = false;
      if (typedSelected !== null) for (let other = 0; other < 81; other++) if (other !== typedSelected && state.typed[other] === digit && related(other, typedSelected)) clash = true;
      const current = typedSelected !== null && state.typed[typedSelected] === digit;
      return { d: String(digit), cls: 'key', label: '輸入 ' + digit, disabled: typedSelected === null || clash || current, pick: () => this.typeDigit(digit) };
    });
    const walk = Object.assign({}, walkPanel, {
      intro: state.walkPhase === 'intro', input: state.walkPhase === 'input', solve: state.walkPhase === 'solve',
      digits: walkDigits,
      eraseDisabled: typedSelected === null || !state.typed[typedSelected],
      empty: state.typed.every((value) => !value),
      erase: () => this.typeDigit(0),
      startInput: () => this.setState({ walkPhase: 'input', walkSelected: 40 }),
      example: () => { this.stopPlaying(); this.setState({ walkPhase: 'solve', walkIndex: 0, dialog: null, playing: false }); },
      reset: () => { const typed = []; for (let index = 0; index < 81; index++) typed.push(0); this.setState({ typed: typed, dialog: null }); }
    });

    const recentFilters = [['all', '全部'], ['easy', '簡單'], ['medium', '中等'], ['hard', '困難']].map((pair) => ({
      label: pair[1], cls: on(state.recentFilter === pair[0]), pressed: state.recentFilter === pair[0],
      pick: () => this.setState({ recentFilter: pair[0] })
    }));
    const recentGames = RECENT.filter((game) => state.recentFilter === 'all' || game.key === state.recentFilter).map((game) => ({
      level: game.level, when: game.when, time: game.won ? game.time : '已放棄', timeCls: game.won ? '' : 'gave',
      hints: String(game.hints), won: game.won, gaveUp: !game.won
    }));

    const flip = (key) => () => { const toggles = Object.assign({}, state.toggles); toggles[key] = !toggles[key]; this.setState({ toggles: toggles }); };
    const toggleClasses = {}, togglePressed = {}, flips = {};
    Object.keys(state.toggles).forEach((key) => { toggleClasses[key] = on(state.toggles[key], 'tg'); togglePressed[key] = state.toggles[key]; flips[key] = flip(key); });
    const styleKeys = ['pixel', 'cyber', 'ink', 'chalk', 'blueprint', 'aurora'];
    const styleClasses = {}, stylePressed = {}, pickStyle = {};
    styleKeys.forEach((key) => { styleClasses[key] = on(STYLE.key === key, 'opt'); stylePressed[key] = STYLE.key === key; pickStyle[key] = () => this.say('這張畫布只示範「' + STYLE.name + '」'); });
    const themeClasses = {}, themePressed = {}, pickTheme = {};
    [0, 1, 2, 3].forEach((theme) => { themeClasses['t' + theme] = on(state.theme === theme, 'sw'); themePressed['t' + theme] = state.theme === theme; pickTheme['t' + theme] = () => this.setState({ theme: theme }); });
    const colorMode = state.followSystem ? 'system' : state.mode;
    const pickMode = (mode) => () => this.setState({ mode: mode, followSystem: false });
    const modeOptions = STYLE.modes.map((pair) => ({ label: pair[1], cls: on(state.mode === pair[0]), pressed: state.mode === pair[0], pick: pickMode(pair[0]) }));
    const colorModeOptions = [{ label: '跟隨系統', cls: on(colorMode === 'system'), pick: () => this.setState({ followSystem: true }) }].concat(
      STYLE.modes.map((pair) => ({ label: pair[1], cls: on(colorMode === pair[0]), pick: pickMode(pair[0]) })));
    const dialogs = { newGame: state.dialog === 'newGame', menu: state.dialog === 'menu', clear: state.dialog === 'clear', reset: state.dialog === 'reset', unknown: state.dialog === 'unknown', done: tab === 'done' };
    const openDialog = {};
    ['newGame', 'menu', 'clear', 'reset', 'unknown'].forEach((name) => { openDialog[name] = () => this.setState({ dialog: name, toast: '' }); });
    const goTo = {};
    ['home', 'game', 'hint', 'done', 'stats', 'review', 'walk', 'settings', 'changelog'].forEach((name) => { goTo[name] = go(name); });
    const tabFor = tab === 'changelog' ? 'settings' : tab;

    return {
      rootCls: 'art m-' + state.mode + ' t' + state.theme + (state.noteMode ? ' noting' : '') + ' on-' + tab,
      tabs: TABS.map((pair) => ({ label: pair[1], cls: on(tabFor === pair[0]), pressed: tabFor === pair[0], go: go(pair[0]) })),
      modeOptions: modeOptions, colorModeOptions: colorModeOptions,
      isHome: tab === 'home', isGameScreen: tab === 'game' || tab === 'hint' || tab === 'done', isHint: tab === 'hint',
      showDifficultyPill: tab !== 'hint', showInputs: tab !== 'hint',
      isStats: tab === 'stats', isReview: tab === 'review', isWalk: tab === 'walk', isSettings: tab === 'settings', isChangelog: tab === 'changelog',
      timerText: tab === 'done' ? '04:31' : '08:42',
      goTo: goTo, openDialog: openDialog, dialogs: dialogs,
      closeDialog: () => this.setState({ dialog: null }),
      hasToast: state.toast !== '', toast: state.toast,
      autoNotes: () => this.autoNotes(),
      checkConflicts: () => this.say('沒有發現重複的數字'),
      difficulties: ['easy', 'medium', 'hard'].map((key) => ({ label: LEVELS[key], cls: on(state.difficulty === key, 'dopt'), pressed: state.difficulty === key, pick: () => this.setState({ difficulty: key }) })),
      boardCells: boardCells, digits: digits,
      callout: { left: ((focusColumn >= 6 ? focusColumn : focusColumn + 1) / 9 * 100).toFixed(3) + '%', top: (focusRow / 9 * 100).toFixed(3) + '%', name: 'R' + (focusRow + 1) + 'C' + (focusColumn + 1), side: (focusColumn >= 6 ? 'callout to-left' : 'callout') + (focus < 0 ? ' off' : '') },
      noteLabel: state.noteMode ? '筆記 開' : '筆記', noteCls: on(state.noteMode, 'ctl'), notePressed: state.noteMode,
      toggleNote: () => this.setState({ noteMode: !state.noteMode }),
      undo: () => this.undo(), erase: () => this.erase(),
      hint: hint, review: review, walk: walk,
      recentFilters: recentFilters, recentGames: recentGames,
      styleClasses: styleClasses, stylePressed: stylePressed, pickStyle: pickStyle,
      themeClasses: themeClasses, themePressed: themePressed, pickTheme: pickTheme,
      toggleClasses: toggleClasses, togglePressed: togglePressed, flip: flips,
      languageClasses: { system: on(state.language === 'system'), en: on(state.language === 'en'), zh: on(state.language === 'zh') },
      pickLanguage: { system: () => this.setState({ language: 'system' }), en: () => this.setState({ language: 'en' }), zh: () => this.setState({ language: 'zh' }) }
    };
  }
}
