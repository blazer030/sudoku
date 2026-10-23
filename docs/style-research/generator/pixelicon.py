# 8-bit's app icon, drawn on a 27×27 pixel grid: a handheld for 掌機 and a red-and-white pad under an
# NES-coloured board for 紅白機. Colours are --ai-* properties so the cartridge palettes recolour it.
SIZE = 27
UNIT = 4


def blank():
    return [['.'] * SIZE for _ in range(SIZE)]


def fill(grid, x0, y0, x1, y1, char):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            grid[y][x] = char


def handheld():
    grid = blank()
    fill(grid, 5, 2, 21, 24, 'B')
    for x, y in [(5, 2), (21, 2), (5, 24), (21, 22), (21, 23), (21, 24), (20, 23), (20, 24), (19, 24)]:
        grid[y][x] = '.'
    body = [(x, y) for y in range(SIZE) for x in range(SIZE) if grid[y][x] == 'B']
    for x, y in body:
        if x + 1 < SIZE and y + 1 < SIZE and grid[y + 1][x + 1] == '.':
            grid[y + 1][x + 1] = 'H'
    fill(grid, 7, 4, 19, 14, 'K')
    fill(grid, 9, 5, 17, 13, 'S')
    pattern = ['0', '1', '0', '1', 'X', '1', '0', '1', '0']
    for index, char in enumerate(pattern):
        column, row = index % 3, index // 3
        fill(grid, 10 + column * 3, 6 + row * 3, 11 + column * 3, 7 + row * 3, char)
    grid[8][8] = 'L'
    fill(grid, 8, 17, 9, 22, 'D')
    fill(grid, 6, 19, 11, 20, 'D')
    fill(grid, 16, 19, 17, 20, 'A')
    fill(grid, 19, 17, 20, 18, 'A')
    fill(grid, 11, 23, 12, 23, 'G')
    fill(grid, 14, 23, 15, 23, 'G')
    for x, y in [(18, 22), (19, 21), (19, 22), (20, 21)]:
        grid[y][x] = 'G'
    return grid


def famicom():
    grid = blank()
    for x, y, char in [(2, 3, '*'), (23, 2, 'y'), (4, 12, 'y'), (22, 10, '*'), (24, 15, '*'), (1, 8, '*'), (21, 5, '*'), (3, 16, '*')]:
        grid[y][x] = char
    colours = ['n', 'r', 'n', 'g', 'y', 'n', 'b', 'n', 'r']
    for index, char in enumerate(colours):
        column, row = index % 3, index // 3
        fill(grid, 6 + column * 5, 1 + row * 5, 9 + column * 5, 4 + row * 5, char)
    fill(grid, 3, 18, 25, 25, 'k')
    fill(grid, 2, 17, 24, 24, 'C')
    fill(grid, 3, 18, 23, 23, 'W')
    fill(grid, 6, 19, 7, 22, 'D')
    fill(grid, 4, 20, 9, 21, 'D')
    fill(grid, 11, 21, 12, 21, 'K')
    fill(grid, 14, 21, 15, 21, 'K')
    fill(grid, 18, 20, 19, 21, 'A')
    fill(grid, 21, 20, 22, 21, 'A')
    fill(grid, 3, 18, 23, 18, 'W')
    return grid


HANDHELD_COLOURS = {
    '.': 'var(--ai-s2)', 'B': '#D9D5CD', 'H': 'var(--ai-s0)', 'K': '#56535F', 'S': 'var(--ai-s3)',
    '0': 'var(--ai-s0)', '1': 'var(--ai-s1)', 'X': 'var(--ai-s0)', 'L': '#E0303C', 'D': '#26252B',
    'A': '#A2195B', 'G': '#8E8A84',
}
FAMICOM_COLOURS = {
    '.': '#000000', '*': '#FCFCFC', 'y': 'var(--ai-hot)', 'n': '#1E1E3C', 'r': '#F83800', 'g': '#58D854',
    'b': '#3CBCFC', 'k': '#3C3C3C', 'C': '#C81838', 'W': '#F8E8C8', 'D': '#141414', 'K': '#7C7C7C', 'A': '#A80020',
}


def to_svg_group(grid, colours, css_class):
    rects = [f'<rect width="{SIZE * UNIT}" height="{SIZE * UNIT}" style="fill: {colours["."]}"/>']
    for y, row in enumerate(grid):
        x = 0
        while x < SIZE:
            char = row[x]
            start = x
            while x < SIZE and row[x] == char:
                x += 1
            if char != '.':
                rects.append(f'<rect x="{start * UNIT}" y="{y * UNIT}" width="{(x - start) * UNIT}" height="{UNIT}" style="fill: {colours[char]}"/>')
    return f'<g class="{css_class}">' + ''.join(rects) + '</g>'


PIXEL_ICON = ('<svg class="appicon" viewBox="0 0 108 108" shape-rendering="crispEdges" role="img" aria-label="{label}">\n'
              + to_svg_group(handheld(), HANDHELD_COLOURS, 'pv-light') + '\n'
              + to_svg_group(famicom(), FAMICOM_COLOURS, 'pv-dark') + '\n</svg>')


if __name__ == '__main__':
    for grid in (handheld(), famicom()):
        print('\n'.join(''.join(row) for row in grid)); print()
