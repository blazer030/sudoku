# The app's built stylesheet, moved from the document into an artboard: its :root, html and body become the phone's
# wrappers (.lsh-root, .lsh-body), its viewport units the phone's (--lsh-vw and the like, set on .lsh-root), and its
# media queries are settled for the phone's size. Shared by the boards that show the running app's own markup.
import re


def evaluate_media(prelude, width, height):
    """True to unwrap, False to drop, None to keep the query as it is."""
    query = prelude[len('@media'):].strip()
    known, unknown = [], False
    for condition in re.findall(r'\(([^()]*)\)', query):
        match = re.match(r'\s*(min|max)-(width|height)\s*:\s*([\d.]+)(px|rem)\s*$', condition)
        if not match:
            unknown = True
            continue
        bound, axis, value, unit = match.groups()
        size = float(value) * (16 if unit == 'rem' else 1)
        actual = width if axis == 'width' else height
        known.append(actual >= size if bound == 'min' else actual <= size)
    if ' or ' in query or ',' in query:
        return None
    if known and not all(known):
        return False
    if unknown:
        return None
    return True


def rewrite_selector(selector):
    selector = selector.replace(':root', '.lsh-root')
    selector = re.sub(r'(?<![\w\-.#\\=:"\'])html(?![\w\-\\])', '.lsh-root', selector)
    selector = re.sub(r'(?<![\w\-.#\\=:"\'])body(?![\w\-\\])', '.lsh-body', selector)
    return selector


def rewrite_units(declaration):
    parts = re.split(r'(url\([^)]*\))', declaration)
    for index in range(0, len(parts), 2):
        parts[index] = re.sub(r'(?<![\w.\-#\\])(-?\d*\.?\d+)(vw|vh|dvh|svh|lvh|vmax|vmin)(?![\w-])',
                              lambda match: f'calc({match.group(1)}*var(--lsh-{match.group(2)}))', parts[index])
    return ''.join(parts)


def rewrite_css(css, assets, width, height):
    """The app's built stylesheet, moved from the document into an artboard's phone of width x height."""
    output, stack, buffer = [], [], []
    quote, depth, index = None, 0, 0

    def dropping():
        return 'drop' in stack

    def emit(text):
        if not dropping():
            output.append(text)

    while index < len(css):
        character = css[index]
        if quote:
            buffer.append(character)
            if character == '\\':
                buffer.append(css[index + 1])
                index += 1
            elif character == quote:
                quote = None
        elif character in '"\'':
            quote = character
            buffer.append(character)
        elif character == '\\':
            buffer.append(css[index:index + 2])
            index += 1
        elif character == '(':
            depth += 1
            buffer.append(character)
        elif character == ')':
            depth -= 1
            buffer.append(character)
        elif depth == 0 and character == '{':
            prelude = ''.join(buffer).strip()
            buffer = []
            parent = stack[-1] if stack else None
            if parent == 'keyframes':
                stack.append('frame')
                emit(prelude + '{')
            elif prelude.startswith('@media'):
                verdict = evaluate_media(prelude, width, height)
                if verdict is False:
                    stack.append('drop')
                elif verdict is True:
                    stack.append('unwrap')
                else:
                    stack.append('at')
                    emit(prelude + '{')
            elif re.match(r'@(-webkit-)?keyframes', prelude):
                stack.append('keyframes')
                emit(prelude + '{')
            elif prelude.startswith('@'):
                stack.append('at')
                emit(prelude + '{')
            else:
                stack.append('rule')
                emit(rewrite_selector(prelude) + '{')
        elif depth == 0 and character in ';}':
            text = ''.join(buffer)
            buffer = []
            if text.strip():
                emit(rewrite_units(text) + (';' if character == ';' else ''))
            if character == '}':
                kind = stack.pop()
                if kind not in ('drop', 'unwrap') and not dropping():
                    output.append('}')
        else:
            buffer.append(character)
        index += 1

    result = ''.join(output)
    for name, url in assets.items():
        result = result.replace(f'url(/assets/{name})', f'url({url})')
    leftover = re.findall(r'url\(/assets/[^)]*\)', result)
    assert not leftover, leftover
    return result


def phone_units(width, height):
    """The custom properties that stand for the phone's viewport units in the rewritten stylesheet."""
    return (f'--lsh-vw:{width / 100}px;--lsh-vh:{height / 100}px;--lsh-dvh:{height / 100}px;--lsh-svh:{height / 100}px;'
            f'--lsh-lvh:{height / 100}px;--lsh-vmax:{max(width, height) / 100}px;--lsh-vmin:{min(width, height) / 100}px')
