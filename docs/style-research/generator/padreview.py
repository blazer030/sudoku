# The owner's review of the floating digit pad in the running app, per style and mode.
# The images are uploaded screenshots of develop; run: python3 padreview.py <project dir>
import sys

ROWS = [
    ('極簡動態', '淺色', '1b5105906a6c5b2028998d77ad044fc9', '深色', '1f6c03424b8e78d2c4c815a9c1b27745'),
    ('實體方塊', '淺色', '34dba08d1c60b6d985bbff1881de8a8a', '深色', '9d6a605f519f5cd09033f6e3198fd36f'),
    ('8-bit', '掌機', 'f6c85dd6e94ff876421250e5389865c5', '紅白機', 'f33ede97dd5ef51a4df1859989678098'),
    ('黑板', '黑板', 'fa8b1ce2f9db4ca5a3aa10684654fa5b', '白板', 'f66ae586c18a195e3d4c25491bcad405'),
    ('藍圖', '藍曬圖', '6d5f7ba561907ecffd5f65a53fa6dcac', '製圖紙', '67aed743eb806cef1d6cc1e93768bfa4'),
    ('極光', '夜空', 'f7523cf2721de845f1d933433a5a306e', '晨光', '14d54f4f49e635e67f008fae114dc9b2'),
    ('紙本筆記', '', '6d4893d63569b4a75bd057717df2e7cb', None, None),
    ('水墨', '', 'abed6f7aba5bbd81775e66c80dd4385d', None, None),
    ('賽博龐克', '', 'f0c74c5c79d88cfe7614d1a5f413cee2', None, None),
]
WIDTH = 2480
IMAGE_WIDTH = 1195
IMAGE_HEIGHT = 470
ROW_HEIGHT = IMAGE_HEIGHT + 56
HEIGHT = 150 + ROW_HEIGHT * len(ROWS)
TITLE = '懸浮數字鍵：各風格驗收'
INTRO = '實際 App 的畫面。每張由左到右：空格、已填的格子（標示目前的數字）、筆記模式。題目是隨機產生的，所以盤面不同。'
CSS = f'''
body{{margin:0}}
*{{box-sizing:border-box}}
.page{{width:{WIDTH}px;background:#F5F4F1;color:#1A1918;font-family:'Noto Sans TC',-apple-system,'PingFang TC',system-ui,sans-serif;padding:40px;display:flex;flex-direction:column;gap:18px}}
h1{{margin:0 0 6px;font-size:40px;line-height:1.15;font-weight:700}}
.intro{{margin:0;font-size:18px;line-height:1.6;color:#555452}}
.row{{display:grid;grid-template-columns:repeat(2,{IMAGE_WIDTH}px);gap:10px}}
.block{{display:flex;flex-direction:column;gap:6px}}
h2{{margin:0;font-size:20px;font-weight:700}}
img{{display:block;width:{IMAGE_WIDTH}px;height:{IMAGE_HEIGHT}px;border-radius:8px}}
'''


def block(style, mode, blob):
    title = f'{style}・{mode}' if mode else style
    return f'<section class="block"><h2>{title}</h2><img src="/_blob/{blob}" alt="{title}的懸浮數字鍵，實際畫面"></section>'


def row(style, first_mode, first_blob, second_mode, second_blob):
    second = block(style, second_mode, second_blob) if second_blob else ''
    return f'<div class="row">{block(style, first_mode, first_blob)}{second}</div>'


body = ''.join(row(*item) for item in ROWS)
html = f"""<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<title>{TITLE}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;700&display=swap">
<style>{CSS}</style>
</helmet>
<div class="page" style="min-height:{HEIGHT}px">
<header><h1>{TITLE}</h1><p class="intro">{INTRO}</p></header>
{body}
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
"""
open(f'{sys.argv[1]}/FloatingPadReview.dc.html', 'w').write(html)
print(HEIGHT)
