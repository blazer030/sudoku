# 8-bit's app icon: the sudoku board as a game screen, on a 54×54 pixel grid (2 units a pixel in the
# 108-unit artwork). Three hearts over a 3×3 box holding 1, 5 and 9, with a cursor on the top-right
# cell; the dark one adds a star field. The palette is fixed: 掌機 (light) is the classic handheld green,
# 紅白機 (dark) the NES colours. Colours are --ai-* properties, set by the 8-bit artboard's own theme or
# inline where an icon is shown outside it.
GRID = 54
UNIT = 108 // GRID

HEART = [
    '.XX.XX.',
    'XXXXXXX',
    'XXXXXXX',
    '.XXXXX.',
    '..XXX..',
    '...X...',
]
DIGITS = {
    1: ['..X..', '.XX..', '..X..', '..X..', '..X..', '..X..', '.XXX.'],
    5: ['XXXXX', 'X....', 'XXXX.', '....X', '....X', 'X...X', '.XXX.'],
    9: ['.XXX.', 'X...X', 'X...X', '.XXXX', '....X', '...X.', '.XX..'],
}

# The box: three 10-pixel cells and four 1-pixel lines, 34 pixels square
CELL = 10
BOX_LEFT = 10
BOX_TOP = 14
BOX_SIZE = 3 * CELL + 4

# Dark only: a sparse star field in the margins around the hearts and the box
STARS = [
    (3, 4, 'bright'), (8, 2, 'dim'), (19, 2, 'dim'), (29, 1, 'bright'), (41, 4, 'dim'), (47, 3, 'blue'),
    (51, 9, 'bright'), (2, 13, 'gold'), (46, 17, 'dim'), (6, 20, 'dim'), (52, 24, 'blue'), (4, 30, 'bright'),
    (48, 34, 'bright'), (7, 40, 'blue'), (51, 44, 'dim'), (2, 49, 'dim'), (12, 51, 'bright'), (24, 50, 'dim'),
    (33, 52, 'gold'), (46, 50, 'bright'),
]
# Two twinkling stars: a bright centre with dim arms
TWINKLES = [(48, 9), (5, 45)]


def cell_origin(index):
    return 1 + index * (CELL + 1)


def draw(colours):
    """The pixels in paint order; a later pixel at the same spot covers an earlier one."""
    pixels = []

    def put(x, y, colour):
        pixels.append((x, y, colour))

    def stamp(rows, left, top, colour):
        for row_index, row in enumerate(rows):
            for column_index, mark in enumerate(row):
                if mark == 'X':
                    put(left + column_index, top + row_index, colour)

    stars = colours.get('stars')
    if stars:
        for x, y, tone in STARS:
            put(x, y, stars[tone])
        for x, y in TWINKLES:
            for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                put(x + dx, y + dy, stars['dim'])
            put(x, y, stars['bright'])
    for left in (14, 23, 32):
        stamp(HEART, left, 6, colours['heart'])
    # The centre cell's fill sits behind the lines
    for y in range(CELL):
        for x in range(CELL):
            put(BOX_LEFT + cell_origin(1) + x, BOX_TOP + cell_origin(1) + y, colours['centreCell'])
    for line in range(4):
        offset = line * (CELL + 1)
        for along in range(BOX_SIZE):
            put(BOX_LEFT + offset, BOX_TOP + along, colours['line'])
            put(BOX_LEFT + along, BOX_TOP + offset, colours['line'])
    # A 5×7 digit sits 3 in from the cell's left and 2 down from its top
    for digit, column, row, colour in [(1, 0, 0, colours['given']), (5, 1, 1, colours['centreDigit']), (9, 2, 2, colours['given'])]:
        stamp(DIGITS[digit], BOX_LEFT + cell_origin(column) + 3, BOX_TOP + cell_origin(row) + 2, colour)
    # The cursor: corner brackets inside the top-right cell
    left = BOX_LEFT + cell_origin(2) + 1
    top = BOX_TOP + cell_origin(0) + 1
    right = left + CELL - 3
    bottom = top + CELL - 3
    cursor = colours['cursor']
    for arm in range(3):
        put(left + arm, top, cursor); put(left, top + arm, cursor)
        put(right - arm, top, cursor); put(right, top + arm, cursor)
        put(left + arm, bottom, cursor); put(left, bottom - arm, cursor)
        put(right - arm, bottom, cursor); put(right, bottom - arm, cursor)
    return pixels


def to_svg_group(colours, css_class):
    """One rect per horizontal run of a colour, row by row."""
    rows = {}
    for x, y, colour in draw(colours):
        rows.setdefault(y, {})[x] = colour
    rects = [f'<rect width="108" height="108" style="fill: {colours["background"]}"/>']
    for y in sorted(rows):
        row = rows[y]
        start = previous = colour = None
        for x in sorted(row):
            if start is not None and x == previous + 1 and row[x] == colour:
                previous = x
                continue
            if start is not None:
                rects.append(f'<rect x="{start * UNIT}" y="{y * UNIT}" width="{(previous - start + 1) * UNIT}" height="{UNIT}" style="fill: {colour}"/>')
            start = previous = x
            colour = row[x]
        if start is not None:
            rects.append(f'<rect x="{start * UNIT}" y="{y * UNIT}" width="{(previous - start + 1) * UNIT}" height="{UNIT}" style="fill: {colour}"/>')
    return f'<g class="{css_class}">' + ''.join(rects) + '</g>'


# 掌機: the cartridge's four shades, s3 lightest
LIGHT = {
    'background': 'var(--ai-s3)', 'line': 'var(--ai-s0)', 'given': 'var(--ai-s0)', 'centreCell': 'var(--ai-s2)',
    'centreDigit': 'var(--ai-s0)', 'heart': 'var(--ai-s1)', 'cursor': 'var(--ai-s1)',
}
# 紅白機 on the 8-bit artboard, whose dark theme sets the shades, the highlight and the entry colour
DARK = {
    'background': 'var(--ai-s3)', 'line': 'var(--ai-s0)', 'given': 'var(--ai-s0)', 'centreCell': 'var(--ai-s2)',
    'centreDigit': 'var(--ai-hot)', 'heart': '#F83800', 'cursor': 'var(--entry-c)',
    'stars': {'bright': 'var(--ai-s0)', 'dim': 'var(--ai-s1)', 'blue': '#3CBCFC', 'gold': '#F8B800'},
}
# 紅白機 shown on its own elsewhere, with only --ai-hot set
DARK_STANDALONE = {
    'background': '#000000', 'line': '#FCFCFC', 'given': '#FCFCFC', 'centreCell': '#1E1E3C',
    'centreDigit': 'var(--ai-hot, #F8B800)', 'heart': '#F83800', 'cursor': '#3CBCFC',
    'stars': {'bright': '#FCFCFC', 'dim': '#6C6C6C', 'blue': '#3CBCFC', 'gold': '#F8B800'},
}

PIXEL_ICON = ('<svg class="appicon" viewBox="0 0 108 108" shape-rendering="crispEdges" role="img" aria-label="{label}">\n'
              + to_svg_group(LIGHT, 'pv-light') + '\n'
              + to_svg_group(DARK, 'pv-dark') + '\n</svg>')
PIXEL_DARK_STANDALONE = to_svg_group(DARK_STANDALONE, 'pv-dark')
