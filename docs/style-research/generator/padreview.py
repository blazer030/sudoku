# The owner's review of the floating digit pad in the running app, per style and mode.
# The images are uploaded screenshots of develop; run: python3 padreview.py <project dir>
import sys

ROWS = [
    ('極簡動態', '淺色', '8acdb3307a8bc9bf013fb8e2ffc96424', '深色', '536e54a57987dd981abd4bee9d9e234e'),
    ('實體方塊', '淺色', 'ff0465064a91936665f4fccf3391e136', '深色', '475e647d3ee80b9d91e44bdf125dcee4'),
    ('8-bit', '掌機', 'aff2f7ce4058e9cf870f5dffbb2bc797', '紅白機', '640f435d943b9c20a3a3b693a1b75cf5'),
    ('黑板', '黑板', '6592c294f7564e0cd931469af5902b65', '白板', '7db227668d7d557979d6f5499c79566b'),
    ('藍圖', '藍曬圖', '76ca93c1316412b6de2106490d6403b1', '製圖紙', 'b476f6180edfad2142715bbdda60cf9d'),
    ('極光', '夜空', '858c1c0294a95c8fd796c766b2f9aca6', '晨光', 'a490a5b09a58e2a2e372e0c4db669a20'),
    ('紙本筆記', '', 'eb00cd3d13ddcb5db0f1ffdf0d1e461b', None, None),
    ('水墨', '', '5ef4e72a423a85b322374b5b7a141683', None, None),
    ('賽博龐克', '', '5833187300d636443c0640bb24d597bc', None, None),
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
