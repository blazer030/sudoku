import json, re, sys, os
sys.path.insert(0,'.')
from icons import ICONS
SRC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'round1')+'/'
s=open(SRC+'Main.dc.html').read()
s=s.replace('六種風格各推到極限：兩個原構想、四個新提案。下方每支手機都能切換首頁、遊戲、設定與深淺色；在遊戲畫面點數字鍵，就能看到該風格的填入特效。',
 '六種風格各推到極限：兩個原構想、四個新提案。第二輪照目前 App 的版面重畫，每支手機都能切換首頁、遊戲、提示步驟、過關、統計、遊戲回顧、解題演示與設定。風格不一定要有深淺兩種：賽博龐克只做深色、水墨只做淺色，黑板的淺色是白板；配色固定的風格改成各有一款專屬 App 圖示。')
s=s.replace('STYLE RESEARCH · 6','STYLE RESEARCH · 6 · 第二輪')
modes={'01':'掌機（淺）／紅白機（深）・固定配色','02':'只有深色・配色固定','03':'只有淺色・配色固定','04':'黑板（深）／白板（淺）・粉筆色固定','05':'藍曬圖（深）／製圖紙（淺）・4 種紙色','06':'夜空（深）／晨光（淺）・4 種主題色'}
for num,line in modes.items():
    pat='<span class="num">'+num+'</span>'
    i=s.index(pat); j=s.index('<p class="mood">',i); k=s.index('</p>',j)+4
    s=s[:k]+'\n<p class="modeline">'+line+'</p>'+s[k:]
from icons import VARIANTS, static_icon, NAMES
VARIANTS['Chalk'][0][1]['--ai-filter']='url(#chalk-main)'
cards=[]
for group,styles in [('經典',['Minimal','Tactile']),('特色',['Paper','Pixel','Cyber','Ink','Chalk','Blueprint','Aurora'])]:
    for style in styles:
        tiles=[]
        for n,(label,_) in enumerate(VARIANTS[style]):
            svg,style_attr=static_icon(style,n,'M'+style+str(n))
            tiles.append('<figure class="ai"><span class="aiw"'+(' style="'+style_attr+'"' if style_attr else '')+'>'+svg+'</span><figcaption>'+label+'</figcaption></figure>')
        cards.append('<div class="aicard"><div class="aipair">'+''.join(tiles)+'</div><p class="ainame">'+NAMES[style]+'<span class="aigroup">'+group+'</span></p></div>')
section=('<section class="icons">\n<h2 class="sh">App 圖示</h2>\n<p class="intro">九個風格各一款專屬圖示，也可以直接拿來當設定頁選風格時的圖片。極簡動態沿用現在的圖示；實體方塊是一盤凸起的方塊、中間那顆被按下；紙本筆記是活頁紙上手畫的九宮格。有深淺兩種的風格圖示也有兩款，有主題色的風格再跟著主題色換顏色。</p>\n<div class="aigrid">\n'+'\n'.join(cards)+'\n</div>\n</section>\n')
anchor='</article>\n</div>\n'
i=s.rindex(anchor)+len(anchor)
s=s[:i]+section+s[i:]
css='''
.modeline{margin:0;font-size:13px;font-weight:600;color:#3D3A34}
.icons{display:flex;flex-direction:column;gap:14px}
.sh{margin:0;font-size:28px;font-weight:700}
.aigrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(170px,100%),1fr));gap:16px}
.aicard{display:flex;flex-direction:column;align-items:center;gap:12px;padding:20px 12px 16px;background:#FFFFFF;border-radius:20px;box-shadow:0 1px 2px rgba(30,28,24,.06),0 8px 24px -12px rgba(30,28,24,.18)}
.aipair{display:flex;gap:14px;justify-content:center}
.ai{margin:0;display:flex;flex-direction:column;align-items:center;gap:6px}
.ai .aiw{display:block;width:72px;height:72px;border-radius:18px;overflow:hidden;box-shadow:0 3px 10px rgba(0,0,0,.22)}
.ai svg{display:block;width:100%;height:100%}
.ai figcaption{font-size:12px;color:#5E5A52}
.ainame{margin:0;display:flex;align-items:center;gap:6px;font-size:15px;font-weight:700}\n.aigroup{font-size:11px;font-weight:600;padding:2px 7px;border-radius:999px;background:#ECEAE4;color:#3D3A34}
'''
s=s.replace('</style>',css+'</style>',1)
H=1760
s=s.replace('min-height:1120px','min-height:'+str(H)+'px').replace('"height":1120','"height":'+str(H))
os.makedirs('out/project',exist_ok=True)
open('out/project/Main.dc.html','w').write(s)
c=json.load(open(SRC+'canvas.json'))
c['boards']['Main.dc.html']['h']=H
ROW=H+440
for k,b in c['boards'].items():
    if k!='Main.dc.html': b['y']=ROW; b['h']=1040
c['notes']['rowTitle']['y']=ROW-260
c['notes']['rowTitle']['text']='六種風格・照目前 App 重畫：首頁、遊戲、提示、過關、統計、回顧、演示、設定'
extra={
 'note1':('\n淺色＝掌機四階綠（主題換成灰、褐、紫四階）；深色＝紅白機黑底，亮色精靈：玩家數字青色、相同數字藍底、爆裂四色。','\n深淺色：保留兩種，改名「掌機」與「紅白機」。配色固定：掌機是經典的黃綠四階，紅白機是 NES 黑底亮色；換了顏色就沒有那個味道，所以不給卡匣配色。\nApp 圖示：數獨盤當遊戲畫面——上方三顆愛心，九宮格裡有 1、5、9，右上一格有游標；掌機是黃綠色，紅白機是 NES 配色加星空。'),
 'note2':('\n深色是原生；淺色＝「白天 HUD」：淺灰底、深藍字、洋紅／青色當墨水，霓虹改成描邊，不靠發光也讀得清楚。','\n只做深色：淺色的白天 HUD 沒有霓虹感，拿掉。配色也固定（洋紅＋青＋黃），不給主題色。\nApp 圖示：黑底切角 HUD 框、青到洋紅漸層邊、中央一格發光。'),
 'note3':('\n淺色＝米白和紙＋墨黑；深色＝墨夜：黑紙、淡墨字、印章轉亮朱。主題色換印泥：紅墨、藍墨、綠墨、紫。','\n只做淺色：墨夜不像水墨，拿掉。印泥也固定朱紅，不給主題色。\nApp 圖示：和紙上一筆圓相、淡墨九宮，右下蓋朱紅「獨」字印。'),
 'note4':('\n深色＝綠黑板＋白／黃／粉／藍粉筆；淺色＝白板＋麥克筆（黑、紅、藍、綠），濾鏡關掉、線條變平滑。','\n兩種模式改名「黑板」與「白板」：白板是麥克筆、線條平滑。粉筆和麥克筆的顏色固定，不給主題色。\nApp 圖示：木框黑板（或灰框白板）上手繪井字、黃色粉筆圈和一個 7，各一款。'),
 'note5':('\n深色＝藍曬圖（主題換底色：藍、青綠、灰藍、褐色重氮紙）；淺色＝白色製圖紙＋藍墨、紅鉛筆標註。','\n兩種模式改名「藍曬圖」與「製圖紙」；四種紙色保留。\nApp 圖示：方格紙上的九宮與尺寸線，選取格是琥珀虛線框，跟著紙色換顏色。'),
 'note6':('\n淺色＝晨光粉彩極光＋白霧玻璃（不透明度拉高確保 4.5:1）；深色＝夜空極光（綠、紫、青）＋深色玻璃。','\n兩種模式改名「晨光」與「夜空」；四種主題色保留。\nApp 圖示：極光光暈上一塊圓角玻璃，九顆光點、中央最亮，跟著主題色換。'),
}
for k,(old,new) in extra.items():
    n=c['notes'][k]
    assert old in n['text'], k
    n['text']=n['text'].replace(old,new)
    n['y']=ROW+1040+80
    n['maxH']=900
PROW=ROW+1040+80+900+380
c['notes']['pickerTitle']={'x':0,'y':PROW-260,'text':'設定頁怎麼選 9 種風格：A 九宮格・B 橫向滑動・C 另開一頁','kind':'title1','maxW':1450}
for i,(key,title) in enumerate([('PickerA.dc.html','A · 九宮格'),('PickerB.dc.html','B · 橫向滑動'),('PickerC.dc.html','C · 另開一頁')]):
    c['boards'][key]={'x':i*510,'y':PROW,'w':430,'h':884,'title':title,'is_interactive':True}
    if key not in c['order']: c['order'].append(key)
c['boards']['PickerFlow.dc.html']={'x':0,'y':PROW+884+440,'w':860,'h':924,'title':'定案方向：設定 → 外觀頁（點了就套用）','is_interactive':True}
if 'PickerFlow.dc.html' not in c['order']: c['order'].append('PickerFlow.dc.html')
json.dump(c,open('out/project/canvas.json','w'),ensure_ascii=False,indent=1)
print('ok',len(s))
