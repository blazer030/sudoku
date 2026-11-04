# The app's line icons as Minimal shows them: every lucide icon it imports, grouped by family so look-alikes
# sit side by side, with each place it appears and the size it appears at. Paths in lucide_icons.json come
# from lucide-vue-next itself. Run: python3 iconinventory.py, then copy out/project/IconsMinimal.dc.html
# into project/.
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
PATHS = json.load(open(os.path.join(HERE, 'lucide_icons.json')))
WIDTH = 1280
HEIGHT = 3252

GROUPS = [
    ('筆與擦', [
        ('Pencil', [('遊戲・筆記模式', 22), ('回顧・「填入」標籤', 14), ('解題演示・自己輸入題目', 18)]),
        ('PencilLine', [('提示、解題演示・「填入答案」標籤', 14)]),
        ('StickyNote', [('回顧・「筆記」標籤', 14)]),
        ('Highlighter', [('設定・標示相同數字', 20)]),
        ('Eraser', [('遊戲・數字鍵的擦除', 20), ('提示・清除填錯的數字', 18), ('回顧・「擦除」標籤', 14), ('設定・自動移除筆記', 20)]),
    ]),
    ('復原與重來', [
        ('Undo2', [('遊戲・復原', 22), ('回顧・「復原」標籤', 14)]),
        ('RotateCcw', [('過關・再玩一次', 20), ('解題演示・重設按鈕', 18), ('解題演示・重設對話框', 32)]),
        ('History', [('過關・遊戲回顧', 20)]),
    ]),
    ('提示與自動', [
        ('Lightbulb', [('遊戲・提示按鈕', 22), ('遊戲標題列・提示次數', 13), ('統計、回顧・提示次數', 11), ('回顧・「提示」標籤', 14)]),
        ('Sparkles', [('提示選單・自動筆記', 20), ('回顧・「自動筆記」標籤', 14), ('設定・動態效果', 20)]),
        ('Wand2', [('首頁・解題演示入口', 22), ('解題演示・介紹卡', 20)]),
        ('ScanSearch', [('提示選單・檢查衝突', 20)]),
        ('Eye', [('提示選單・揭示一格', 20)]),
        ('EyeOff', [('提示・筆記已隱藏的說明', 12)]),
    ]),
    ('警告與說明', [
        ('TriangleAlert', [('新遊戲對話框・放棄進行中的遊戲', 32)]),
        ('CircleAlert', [('解題演示・無解對話框', 32), ('提示・填錯數字', 18)]),
        ('CircleHelp', [('解題演示・多解對話框', 32), ('解題演示・解數不明對話框', 32)]),
        ('Info', [('設定・關於分組', 16), ('解題演示・注意事項', 16)]),
    ]),
    ('步驟與結果', [
        ('ListFilter', [('提示、解題演示・「排除」標籤', 14)]),
        ('LayoutGrid', [('回顧・「初始盤面」標籤', 14)]),
        ('Trophy', [('過關・獎盃', 40), ('統計、回顧・完成的遊戲', 18), ('回顧、解題演示・「完成」標籤', 14)]),
        ('X', [('統計、回顧・放棄的遊戲', 18), ('回顧・「放棄」標籤', 14)]),
        ('Check', [('選項方塊・已開啟', 14), ('外觀頁・選中的主題色', 18)]),
    ]),
    ('開始與進行', [
        ('Plus', [('首頁・新遊戲', 20)]),
        ('Play', [('首頁・繼續遊戲', 20), ('新遊戲對話框・開始', 20), ('回顧、解題演示・播放', 20)]),
        ('Pause', [('回顧、解題演示・暫停', 20)]),
        ('Timer', [('遊戲標題列・計時', 18)]),
        ('Save', [('離開對話框・圖示', 32), ('離開對話框・儲存並離開', 20)]),
    ]),
    ('導覽與連結', [
        ('ChevronLeft', [('各頁標題列・返回', 24), ('步驟導覽・上一步', 20)]),
        ('ChevronRight', [('設定、贊助・列表右側箭頭', 18), ('統計・最近遊戲列', 20), ('步驟導覽・下一步', 20), ('提示・下一步按鈕', 18)]),
        ('ExternalLink', [('設定・隱私權政策', 18)]),
    ]),
    ('入口與設定分組', [
        ('Settings', [('首頁・設定入口', 22)]),
        ('ChartBar', [('首頁・統計入口', 22), ('統計・還沒有紀錄的畫面', 36)]),
        ('Gamepad2', [('設定・遊戲分組', 16)]),
        ('Languages', [('設定・語言分組', 16)]),
        ('Database', [('設定・資料分組', 16)]),
        ('Trash2', [('設定・清除紀錄', 18), ('清除紀錄對話框', 32)]),
    ]),
    ('外觀', [
        ('Palette', [('設定・外觀分組', 16), ('外觀頁・主題色分組', 16)]),
        ('Shapes', [('外觀頁・風格分組', 16)]),
        ('SunMoon', [('外觀頁・深淺色分組', 16)]),
        ('Smartphone', [('外觀頁・App 圖示配合風格', 20)]),
    ]),
    ('設定開關', [
        ('Crosshair', [('設定・標示同列、欄、宮', 20)]),
        ('Hash', [('設定・剩餘數量', 20)]),
    ]),
]


def svg(name, size):
    return (f'<svg viewBox="0 0 24 24" width="{size}" height="{size}" fill="none" stroke="currentColor" '
            f'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{PATHS[name]}</svg>')


def card(name, uses):
    smallest = min(size for _, size in uses)
    rows = ''.join(f'<li><span>{label}</span><b>{size}</b></li>' for label, size in uses)
    return (f'<article class="card"><div class="top"><span class="tile">{svg(name, 36)}</span>'
            f'<span class="real">{svg(name, smallest)}</span><h3>{name}</h3></div>'
            f'<ul>{rows}</ul></article>')


def section(title, icons):
    cards = ''.join(card(name, uses) for name, uses in icons)
    return f'<section><h2>{title}<small>{len(icons)}</small></h2><div class="grid">{cards}</div></section>'


CSS = '''
body{margin:0}
*{box-sizing:border-box}
.page{width:%dpx;background:#F5F4F1;color:#1A1918;font-family:'Noto Sans TC',-apple-system,'PingFang TC',system-ui,sans-serif;padding:48px 48px 56px;display:flex;flex-direction:column;gap:32px}
.kicker{margin:0 0 8px;font:500 13px/1 'IBM Plex Mono',monospace;letter-spacing:.08em;color:#555452}
h1{margin:0 0 10px;font-size:40px;line-height:1.15;font-weight:700}
.intro{margin:0;font-size:16px;line-height:1.6;color:#555452;max-width:800px}
section{display:flex;flex-direction:column;gap:12px}
h2{margin:0;font-size:20px;font-weight:700;display:flex;align-items:baseline;gap:8px}
h2 small{font:500 14px/1 'IBM Plex Mono',monospace;color:#555452}
.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.card{background:#FFFFFF;border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:10px;box-shadow:0 1px 2px rgba(26,25,24,.06)}
.top{display:flex;align-items:center;gap:10px}
.tile{width:56px;height:56px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:14px;background:#F0EFEB}
.real{width:40px;height:40px;flex:none;display:flex;align-items:center;justify-content:center}
h3{margin:0;min-width:0;font:500 14px/1.2 'IBM Plex Mono',monospace;overflow-wrap:anywhere}
ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:5px}
li{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:13px;line-height:1.4;color:#555452}
li b{flex:none;font:500 12px/1.4 'IBM Plex Mono',monospace;color:#1A1918}
''' % WIDTH


def build():
    total = sum(len(icons) for _, icons in GROUPS)
    assert total == len(PATHS) == 43
    sections = ''.join(section(title, icons) for title, icons in GROUPS)
    return f'''<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<title>Icon 盤點</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;700&family=IBM+Plex+Mono:wght@500&display=swap">
<style>{CSS}</style>
</helmet>
<div class="page" style="min-height:{HEIGHT}px">
<header><p class="kicker">ICONS · MINIMAL · {total}</p><h1>App 目前用到的 {total} 個 Icon</h1><p class="intro">全部風格共用這一套 lucide 線條圖。每張卡片左邊是放大的樣子，右邊是實際最小的尺寸；下面列出出現的位置和尺寸（px）。接近的 Icon 排在同一區，方便比對。</p></header>
{sections}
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
    path = os.path.join(HERE, 'out/project/IconsMinimal.dc.html')
    open(path, 'w').write(build())
    print(path, WIDTH, HEIGHT)
