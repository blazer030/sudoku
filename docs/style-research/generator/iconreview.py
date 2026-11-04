# The owner's review of the icons in the running app: real screens, each style against lucide where the owner asked.
# The images are uploaded screenshots of feature/style-icons; run: python3 iconreview.py <project dir>
import sys

BLOB = {
    'aurora-dark': '9ff6de0d6e3fdbb3ac1fd1bc991b9959', 'aurora-dark-lucide': '374d8a4821d3173f774292b313bafdd9',
    'aurora-light': 'a6b10d1a620dd37f42eec56717875c25', 'aurora-light-lucide': 'e97def08e8187d708b485f73a1dfd280',
    'tactile-light': 'b6ba065a39230784286dede74ed6f05c', 'tactile-light-lucide': '8f515dc6b54ceb4515f382ea6c7d420a',
    'tactile-dark': '633ab481f5f099aaf1b07e5b13fd9405', 'tactile-dark-lucide': 'a57e62b8c77487ecbd4464a39e13f6b1',
    'pixel-light': '83dc898d579bf891778adc6fc8ad9cb0', 'pixel-light-lucide': 'bd4a868601680ab7b1a936ecd4a4790d',
    'cyber-dark': '05c7f17f678876e445efe63b72c97e43', 'cyber-dark-lucide': '458dadbcad62e95f97dd6e827e556f02',
    'pixel-dark': '14cb94c835ab65c5503615b4389a6805', 'chalkboard-dark': 'd9bb9e94d62a129871c5f0b31ea84edb',
    'chalkboard-light': '18d2c1059729c2e60473bd6d05ede3a6', 'blueprint-dark': '4c542cee9b9ad1cf4a733ef47b452918',
    'blueprint-light': 'c259e063923529c9c651985953bad908', 'paper-light': 'ab0052801ac628c7f156592e9f87971d',
    'ink-light': '9bdfcb1d0aef84b27b9725d2e46f5e42',
}
PAGES = ['首頁', '遊戲', '提示選單', '提示面板', '過關', '回顧', '統計', '設定', '外觀', '放棄對話框']
WIDTH = 2480
IMAGE_WIDTH = 2400
IMAGE_HEIGHT = 517

COMPARED = [
    ('極光・夜空', '線條會不會太淡', 'aurora-dark'), ('極光・晨光', '線條會不會太淡', 'aurora-light'),
    ('實體方塊・淺色', '實心後會不會不清楚或太重', 'tactile-light'), ('實體方塊・深色', '實心後會不會不清楚或太重', 'tactile-dark'),
    ('8-bit・掌機', '實心後會不會不清楚或太重', 'pixel-light'),
    ('賽博龐克', '會不會太刺眼', 'cyber-dark'),
]
OTHERS = [
    ('8-bit・紅白機', '畫板沒畫過', 'pixel-dark'), ('黑板', '', 'chalkboard-dark'), ('白板', '畫板沒畫過', 'chalkboard-light'),
    ('藍圖・藍曬圖', '', 'blueprint-dark'), ('藍圖・製圖紙', '畫板沒畫過', 'blueprint-light'),
    ('紙本筆記', '', 'paper-light'), ('水墨', '', 'ink-light'),
]
HEADS = ''.join(f'<span>{page}</span>' for page in PAGES)
CSS = f'''
body{{margin:0}}
*{{box-sizing:border-box}}
.page{{width:{WIDTH}px;background:#F5F4F1;color:#1A1918;font-family:'Noto Sans TC',-apple-system,'PingFang TC',system-ui,sans-serif;padding:40px;display:flex;flex-direction:column;gap:18px}}
h1{{margin:0 0 6px;font-size:40px;line-height:1.15;font-weight:700}}
.intro{{margin:0;font-size:18px;line-height:1.6;color:#555452}}
.heads{{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));width:{IMAGE_WIDTH}px;font-size:16px;font-weight:700;text-align:center}}
.block{{display:flex;flex-direction:column;gap:6px}}
h2{{margin:0;font-size:20px;font-weight:700}}
h2 small{{margin-left:10px;font-size:16px;font-weight:400;color:#555452}}
img{{display:block;width:{IMAGE_WIDTH}px;height:{IMAGE_HEIGHT}px;border-radius:8px}}
'''


def block(title, note, key, suffix=''):
    extra = f'<small>{note}</small>' if note else ''
    return (f'<section class="block"><h2>{title}{suffix}{extra}</h2>'
            f'<img src="/_blob/{BLOB[key]}" alt="{title}{suffix}的實際畫面"></section>')


def page(title, intro, height, body):
    return f"""<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;700&display=swap">
<style>{CSS}</style>
</helmet>
<div class="page" style="min-height:{height}px">
<header><h1>{title}</h1><p class="intro">{intro}</p></header>
<div class="heads">{HEADS}</div>
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{WIDTH},"height":{height}}}}}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{}};
  }}
}}
</script>
</body>
</html>
"""


ROW = IMAGE_HEIGHT + 30 + 6 + 18
compared = ''.join(block(title, note, key) + block(title, '', f'{key}-lucide', '（目前的 lucide）') for title, note, key in COMPARED)
others = ''.join(block(title, note, key) for title, note, key in OTHERS)
target = sys.argv[1]
compare_height = 170 + 40 + ROW * 12
others_height = 170 + 40 + ROW * 7
open(f'{target}/IconsReviewCompare.dc.html', 'w').write(page('Icon 驗收：要確認的三點', '實際 App 的畫面。每個風格上面是新 Icon，下面是目前的 lucide；題目是隨機產生的，所以盤面不同。', compare_height, compared))
open(f'{target}/IconsReviewOthers.dc.html', 'w').write(page('Icon 驗收：其他風格', '實際 App 的畫面，全部是新 Icon。', others_height, others))
print(compare_height, others_height)
