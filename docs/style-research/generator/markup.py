# The screens every style shares. @@icon@@ marks an icon from the style's own set; @@BOARD@@ is the
# style's board block, which every screen fills from {{boardCells}}.

TOOLBAR = '''<div class="tools">
<div class="seg tabs" role="group" aria-label="畫面"><sc-for list="{{tabs}}" as="tab" hint-placeholder-count="8"><button type="button" class="{{tab.cls}}" aria-pressed="{{tab.pressed}}" onClick="{{tab.go}}">{{tab.label}}</button></sc-for></div>
<div class="bar2">
@@MODES@@
<span class="tiphint">@@TIP@@</span>
</div>
</div>'''

MODE_SEG = '''<div class="seg" role="group" aria-label="深淺色"><sc-for list="{{modeOptions}}" as="mode" hint-placeholder-count="2"><button type="button" class="{{mode.cls}}" aria-pressed="{{mode.pressed}}" onClick="{{mode.pick}}">{{mode.label}}</button></sc-for></div>'''

MODE_FIXED = '''<span class="modefixed"><i style="background: @@DOT@@"></i>@@LABEL@@</span>'''

HOME = '''<sc-if value="{{isHome}}" hint-placeholder-val="{{false}}">
<div class="screen home">
@@HOMEDECOR@@
<div class="brand">
@@MARK@@
<h1 class="title">數獨</h1>
<p class="sub">動動腦，練練推理</p>
</div>
<div class="grow"></div>
<div class="stack">
<button type="button" class="continue" onClick="{{goTo.game}}">
<span class="ctop">@@play@@<span class="ctitle">繼續遊戲</span></span>
<span class="chips"><span class="chip">中等</span><span class="chip">08:42</span><span class="chip">已填 46%</span></span>
</button>
<div class="card newgame">
<div class="diff" role="group" aria-label="難度">
<sc-for list="{{difficulties}}" as="level" hint-placeholder-count="3"><button type="button" class="{{level.cls}}" aria-pressed="{{level.pressed}}" onClick="{{level.pick}}">{{level.label}}</button></sc-for>
</div>
<button type="button" class="btn primary" onClick="{{openDialog.newGame}}">@@plus@@<span>新遊戲</span></button>
</div>
</div>
<div class="grow"></div>
<div class="tiles">
<button type="button" class="tile" onClick="{{goTo.stats}}">@@stats@@<span class="tlabel">統計</span><span class="tsub">勝率 80%</span></button>
<button type="button" class="tile" onClick="{{goTo.walk}}">@@wand@@<span class="tlabel">解題演示</span><span class="tsub">輸入題目看解法</span></button>
<button type="button" class="tile" onClick="{{goTo.settings}}">@@gear@@<span class="tlabel">設定</span><span class="tsub">主題、深淺色、語言</span></button>
</div>
</div>
</sc-if>'''

NAV = '''<div class="nav">
<button type="button" class="navb prev" aria-label="上一步" disabled="{{@N.atStart}}" onClick="{{@N.prev}}">@@chevron@@</button>
<sc-if value="{{@N.useDots}}" hint-placeholder-val="{{true}}"><span class="dots" aria-hidden="true"><sc-for list="{{@N.dots}}" as="dot" hint-placeholder-count="2"><i class="{{dot.cls}}"></i></sc-for></span></sc-if>
<sc-if value="{{@N.useCount}}" hint-placeholder-val="{{false}}"><span class="count">{{@N.count}}</span></sc-if>
<button type="button" class="navb" aria-label="下一步" disabled="{{@N.atEnd}}" onClick="{{@N.next}}">@@chevron@@</button>
</div>'''

TAG_ICONS = '<span class="tagic">' + ''.join(
    '@@' + name + '|i-' + key + '@@' for key, name in [
        ('grid', 'grid'), ('pencil', 'pencil'), ('eraser', 'eraser'), ('note', 'note'), ('bulb', 'bulb'),
        ('undo', 'undo'), ('trophy', 'trophy'), ('filter', 'filter'), ('penline', 'penline'), ('x', 'x')]) + '</span>'

HINT_PANEL = '''<div class="group ppanel" role="region" aria-label="提示步驟">
<div class="prow">
<span class="{{hint.tagCls}}"><span class="{{hint.iconCls}}">@@filter|i-filter@@@@penline|i-penline@@</span><span>{{hint.tag}}</span></span>
''' + NAV.replace('@N', 'hint.nav') + '''
</div>
<p class="expl">{{hint.text}}</p>
<div class="pbtns">
<button type="button" class="btn sec" onClick="{{hint.close}}">關閉</button>
<sc-if value="{{hint.isLast}}" hint-placeholder-val="{{false}}"><button type="button" class="btn primary" onClick="{{hint.fill}}"><span class="dchip">{{hint.digit}}</span><span>填入答案</span></button></sc-if>
<sc-if value="{{hint.notLast}}" hint-placeholder-val="{{true}}"><button type="button" class="btn primary" onClick="{{hint.nav.next}}"><span>下一步</span>@@chevron@@</button></sc-if>
</div>
<p class="cap">@@eyeoff@@<span>顯示盤面算出的候選數，你的筆記暫時隱藏</span></p>
</div>'''

PLAY_PANEL = '''<div class="group ppanel" role="region" aria-label="逐步播放">
<div class="prow">
<span class="{{@P.tagCls}}"><span class="{{@P.iconCls}}">''' + TAG_ICONS[len('<span class="tagic">'):] + '''<span>{{@P.tag}}</span></span>
''' + NAV.replace('@N', '@P.nav') + '''
</div>
<p class="expl short">{{@P.text}}</p>
<div class="playrow">
<button type="button" class="playb" aria-label="{{@P.playLabel}}" onClick="{{@P.toggle}}"><sc-if value="{{@P.playing}}" hint-placeholder-val="{{false}}">@@pause@@</sc-if><sc-if value="{{@P.paused}}" hint-placeholder-val="{{true}}">@@play@@</sc-if></button>
<div class="prog" role="progressbar" aria-label="播放進度" aria-valuenow="{{@P.percent}}" aria-valuemin="0" aria-valuemax="100"><i style="width: {{@P.width}}"></i></div>
</div>
</div>'''

GAME = '''<sc-if value="{{isGameScreen}}" hint-placeholder-val="{{true}}">
<div class="screen game">
<div class="ghead">
<button type="button" class="back" onClick="{{goTo.home}}">@@back@@<span>返回</span></button>
<span class="timer">@@clock@@<span>{{timerText}}</span></span>
<sc-if value="{{showDifficultyPill}}" hint-placeholder-val="{{true}}"><span class="pill">中等</span></sc-if>
<sc-if value="{{isHint}}" hint-placeholder-val="{{false}}"><span class="pill hintpill">@@bulb@@<span>提示模式</span></span></sc-if>
</div>
<div class="grow"></div>
@@BOARD@@
<div class="gap20"></div>
<sc-if value="{{showInputs}}" hint-placeholder-val="{{true}}">
<div class="ctrls">
<button type="button" class="ctl" onClick="{{undo}}">@@undo@@<span class="clabel">復原</span></button>
<button type="button" class="{{noteCls}}" aria-pressed="{{notePressed}}" onClick="{{toggleNote}}">@@pencil@@<span class="clabel">{{noteLabel}}</span></button>
<button type="button" class="ctl" onClick="{{openDialog.menu}}">@@bulb@@<span class="clabel">提示</span></button>
</div>
<div class="gap14"></div>
<div class="pad">
<sc-for list="{{digits}}" as="key" hint-placeholder-count="9"><span class="kwrap"><button type="button" class="{{key.cls}}" aria-label="{{key.label}}" disabled="{{key.disabled}}" onClick="{{key.pick}}"><span class="kd">{{key.d}}</span></button><sc-if value="{{key.showBadge}}" hint-placeholder-val="{{true}}"><span class="badge" aria-hidden="true">{{key.remain}}</span></sc-if></span></sc-for>
<span class="kwrap"><button type="button" class="key erase" aria-label="擦除" onClick="{{erase}}">@@eraser@@<span class="kl">擦除</span></button></span>
</div>
</sc-if>
<sc-if value="{{isHint}}" hint-placeholder-val="{{false}}">
''' + HINT_PANEL + '''
</sc-if>
<div class="grow"></div>
</div>
</sc-if>'''

SUBHEAD = '''<div class="shead">
<button type="button" class="back" onClick="{{goTo.@BACK}}">@@back@@<span>返回</span></button>
<span class="stitle">@TITLE</span>
<span class="sp60"></span>
</div>'''

STATS = '''<sc-if value="{{isStats}}" hint-placeholder-val="{{false}}">
<div class="screen settings stats">
''' + SUBHEAD.replace('@BACK', 'home').replace('@TITLE', '統計') + '''
<div class="sscroll">
<p class="sec">總覽</p>
<div class="ov3">
<div class="group ovc"><span class="statnum acc">12</span><span class="statcap">勝場</span></div>
<div class="group ovc"><span class="statnum acc">80%</span><span class="statcap">勝率</span></div>
<div class="group ovc"><span class="statnum">3</span><span class="statcap">連續遊玩天數</span></div>
</div>
<p class="sec">各難度</p>
<div class="group drows">
<div class="drow"><span class="dname">簡單</span><div class="dst"><span><b class="acc">03:12</b><small>最佳</small></span><span><b>04:05</b><small>平均</small></span><span><b>6/6</b><small>完成</small></span></div></div>
<div class="drow"><span class="dname">中等</span><div class="dst"><span><b class="acc">05:48</b><small>最佳</small></span><span><b>07:20</b><small>平均</small></span><span><b>4/5</b><small>完成</small></span></div></div>
<div class="drow"><span class="dname">困難</span><div class="dst"><span><b class="acc">09:41</b><small>最佳</small></span><span><b>12:30</b><small>平均</small></span><span><b>2/4</b><small>完成</small></span></div></div>
</div>
<p class="sec">最近遊戲</p>
<div class="segc four" role="group" aria-label="篩選難度"><sc-for list="{{recentFilters}}" as="filter" hint-placeholder-count="4"><button type="button" class="{{filter.cls}}" aria-pressed="{{filter.pressed}}" onClick="{{filter.pick}}">{{filter.label}}</button></sc-for></div>
<div class="lrows">
<sc-for list="{{recentGames}}" as="game" hint-placeholder-count="5"><button type="button" class="group lrow" onClick="{{goTo.review}}"><sc-if value="{{game.won}}" hint-placeholder-val="{{true}}"><span class="lchip">@@trophy@@</span></sc-if><sc-if value="{{game.gaveUp}}" hint-placeholder-val="{{false}}"><span class="lchip gave">@@x@@</span></sc-if><span class="lmain"><b>{{game.level}}</b><small>{{game.when}}</small></span><span class="lside"><b class="{{game.timeCls}}">{{game.time}}</b><small>@@bulb@@{{game.hints}}</small></span>@@chevron@@</button></sc-for>
</div>
</div>
</div>
</sc-if>'''

REVIEW = '''<sc-if value="{{isReview}}" hint-placeholder-val="{{false}}">
<div class="screen settings review">
''' + SUBHEAD.replace('@BACK', 'stats').replace('@TITLE', '遊戲回顧') + '''
<div class="rbody">
<div class="group lrow"><span class="lchip">@@trophy@@</span><span class="lmain"><b>中等</b><small>今天 14:05</small></span><span class="lside"><b>05:48</b><small>@@bulb@@1</small></span></div>
<div class="grow"></div>
<div class="mini">
@@BOARD@@
</div>
<div class="grow"></div>
''' + PLAY_PANEL.replace('@P', 'review') + '''
</div>
</div>
</sc-if>'''

WALK = '''<sc-if value="{{isWalk}}" hint-placeholder-val="{{false}}">
<div class="screen game walk">
<div class="ghead">
<button type="button" class="back" onClick="{{goTo.home}}">@@back@@<span>返回</span></button>
<span class="stitle mid">解題演示</span>
<span></span>
</div>
<div class="grow"></div>
@@BOARD@@
<div class="gap20"></div>
<sc-if value="{{walk.intro}}" hint-placeholder-val="{{true}}">
<div class="group intro">
<div class="irow"><span class="ichip">@@wand@@</span><span>輸入任何一題數獨，看解題器用哪些技巧一步步解開</span></div>
<button type="button" class="btn primary" onClick="{{walk.startInput}}">@@pencil@@<span>自己輸入題目</span></button>
<span class="lab">試試範例</span>
<div class="ex3"><button type="button" class="exb" onClick="{{walk.example}}">簡單</button><button type="button" class="exb" onClick="{{walk.example}}">中等</button><button type="button" class="exb" onClick="{{walk.example}}">困難</button></div>
<p class="cav">@@info@@<span>不一定能解完：題目可能需要更進階的技巧、輸入可能有誤，或題目本身無解或不只一個解。</span></p>
</div>
</sc-if>
<sc-if value="{{walk.input}}" hint-placeholder-val="{{false}}">
<div class="pad">
<sc-for list="{{walk.digits}}" as="key" hint-placeholder-count="9"><span class="kwrap"><button type="button" class="{{key.cls}}" aria-label="{{key.label}}" disabled="{{key.disabled}}" onClick="{{key.pick}}"><span class="kd">{{key.d}}</span></button></span></sc-for>
<span class="kwrap"><button type="button" class="key erase" aria-label="擦除" disabled="{{walk.eraseDisabled}}" onClick="{{walk.erase}}">@@eraser@@<span class="kl">擦除</span></button></span>
</div>
<div class="wtrow">
<button type="button" class="tbtn" disabled="{{walk.empty}}" onClick="{{openDialog.reset}}">@@rotate@@<span>重設</span></button>
<button type="button" class="btn primary" onClick="{{openDialog.unknown}}">解題</button>
</div>
</sc-if>
<sc-if value="{{walk.solve}}" hint-placeholder-val="{{false}}">
''' + PLAY_PANEL.replace('@P', 'walk') + '''
</sc-if>
<div class="grow"></div>
</div>
</sc-if>'''

TOGGLES = [
    ('same', 'highlighter', '標示相同數字', '同樣數字一起亮'),
    ('scope', 'crosshair', '標示同列、欄、宮', '淡淡標出所在範圍'),
    ('flash', 'sparkles', '完成動畫', '完成時閃一下'),
    ('autoNotes', 'eraser', '自動移除筆記', '填入後清掉不可能的筆記'),
    ('remain', 'hash', '剩餘數量', '數字鍵上顯示還差幾個'),
]


def toggle_tiles():
    out = []
    for index, (key, icon, label, desc) in enumerate(TOGGLES):
        wide = ' wide' if index == len(TOGGLES) - 1 else ''
        out.append(f'<button type="button" class="{{{{toggleClasses.{key}}}}}{wide}" onClick="{{{{flip.{key}}}}}" aria-pressed="{{{{togglePressed.{key}}}}}"><span class="ind" aria-hidden="true"></span><span class="tgi">@@{icon}@@</span><span class="tgl">{label}</span><span class="tgd">{desc}</span></button>')
    return '\n'.join(out)


SETTINGS = '''<sc-if value="{{isSettings}}" hint-placeholder-val="{{false}}">
<div class="screen settings">
''' + SUBHEAD.replace('@BACK', 'home').replace('@TITLE', '設定') + '''
<div class="sscroll">
<section class="group">
<h2 class="gh">@@gamepad@@<span>遊戲</span></h2>
<div class="toggles">
''' + toggle_tiles() + '''
</div>
</section>
<section class="group">
<h2 class="gh">@@palette@@<span>外觀</span></h2>
<span class="lab">風格</span>
@@STYLES@@
<span class="lab mt">色彩主題</span>
@@THEMES@@
<span class="lab mt">深淺色</span>
@@COLORMODE@@
<span class="lab mt">App 圖示</span>
<div class="aiblock"><span class="aiw">@@APPICON@@</span><span class="aitext"><b>@@STYLENAME@@專屬圖示</b><small>@@ICONNOTE@@</small></span></div>
<div class="toggles mt"><button type="button" class="{{toggleClasses.icon}} wide" onClick="{{flip.icon}}" aria-pressed="{{togglePressed.icon}}"><span class="ind" aria-hidden="true"></span><span class="tgl">App 圖示配合風格</span><span class="tgd">離開 App 後圖示才會更新</span></button></div>
</section>
<section class="group">
<h2 class="gh">@@language@@<span>語言</span></h2>
<div class="segc" role="group" aria-label="語言">
<button type="button" class="{{languageClasses.system}}" onClick="{{pickLanguage.system}}">跟隨系統</button>
<button type="button" class="{{languageClasses.en}}" onClick="{{pickLanguage.en}}">English</button>
<button type="button" class="{{languageClasses.zh}}" onClick="{{pickLanguage.zh}}">繁體中文</button>
</div>
</section>
<section class="group">
<h2 class="gh">@@database@@<span>資料</span></h2>
<button type="button" class="tbtn danger" onClick="{{openDialog.clear}}">@@trash@@<span>清除所有紀錄</span></button>
</section>
<section class="group">
<h2 class="gh">@@info@@<span>關於</span></h2>
<button type="button" class="rowlink first" onClick="{{goTo.changelog}}"><span>版本與更新日誌</span><span class="rv">2.2.0@@chevron@@</span></button>
<button type="button" class="rowlink"><span>隱私權政策</span><span class="rv">@@external@@</span></button>
</section>
</div>
</div>
</sc-if>'''

CHANGES = [
    ('全新外觀：三種風格可以選（極簡動態、實體方塊、紙本筆記），各有自己的主題色，並支援淺色和深色模式', False),
    ('「揭示一格」會一步一步帶你看推理過程', False),
    ('遊戲回顧和解題演示改成逐步播放，更容易看懂', False),
    ('統計頁可以依難度看到更多紀錄', False),
    ('操作更順手：寫筆記更快、標示更清楚，還有許多小改善', False),
    ('更輕巧也更好用：下載大小減少約一半，返回鍵會先關閉選單和對話框', True),
]

CHANGELOG = '''<sc-if value="{{isChangelog}}" hint-placeholder-val="{{false}}">
<div class="screen settings">
''' + SUBHEAD.replace('@BACK', 'settings').replace('@TITLE', '更新日誌') + '''
<div class="sscroll">
<p class="note12">標有 App 的項目只適用於 Android App。</p>
<div class="group clog">
<div class="centry"><div class="chead"><b>v2.2.0</b><span>2026-10-23</span></div><ul class="clist">
''' + '\n'.join('<li>' + text + ('<span class="apptag">App</span>' if app else '') + '</li>' for text, app in CHANGES) + '''
</ul></div>
</div>
</div>
</div>
</sc-if>'''

DIALOGS = '''<sc-if value="{{dialogs.newGame}}" hint-placeholder-val="{{false}}">
<div class="layer"><button type="button" class="scrimbg" aria-label="留在首頁" onClick="{{closeDialog}}"></button>
<div class="group dialog" role="dialog" aria-label="還有一局沒完成">
<span class="dicon warn">@@alert@@</span>
<h2 class="dtitle">還有一局沒完成</h2>
<p class="dsum">中等・已玩 08:42</p>
<p class="dmsg">放棄會記為一場未完成，會影響勝率</p>
<div class="dbtns">
<button type="button" class="btn primary" onClick="{{goTo.game}}">@@play@@<span>繼續原本那局</span></button>
<button type="button" class="tbtn danger" onClick="{{goTo.game}}">放棄並開新局</button>
<button type="button" class="tbtn" onClick="{{closeDialog}}">留在首頁</button>
</div>
</div>
</div>
</sc-if>
<sc-if value="{{dialogs.menu}}" hint-placeholder-val="{{false}}">
<div class="layer menu"><button type="button" class="scrimbg" aria-label="關閉提示選單" onClick="{{closeDialog}}"></button>
<div class="group hmenu" role="dialog" aria-label="提示">
<h2 class="mh">提示</h2>
<p class="ms">本局還剩 3 次提示</p>
<p class="mn">每局第一次提示免費，不計入統計</p>
<button type="button" class="mopt" onClick="{{autoNotes}}">@@sparkles@@<span>自動筆記</span></button>
<button type="button" class="mopt" onClick="{{checkConflicts}}">@@scan@@<span><span>檢查衝突</span><span class="msub">找出同列、欄、宮裡重複的數字</span></span></button>
<hr class="mdiv">
<button type="button" class="mopt reveal" onClick="{{goTo.hint}}">@@eye@@<span>揭示一格</span></button>
</div>
</div>
</sc-if>
<sc-if value="{{dialogs.done}}" hint-placeholder-val="{{false}}">
<div class="layer done"><span class="scrimbg" aria-hidden="true"></span>
@@CELEBRATE@@
<div class="group dialog" role="dialog" aria-label="恭喜過關">
<span class="trophy">@@trophy@@</span>
<h2 class="dtitle big">恭喜過關！</h2>
<div class="pills"><span class="pill">中等</span><span class="newrec">新紀錄！</span></div>
<p class="dmsg">你完成了這道題目！</p>
<div class="dstats"><div><span class="statnum acc">04:31</span><span class="statcap">時間</span></div><div><span class="statnum">1</span><span class="statcap">提示</span></div></div>
<div class="dbtns">
<button type="button" class="btn primary" onClick="{{goTo.game}}">@@rotate@@<span>再玩一局</span></button>
<button type="button" class="btn ghost" onClick="{{goTo.review}}">@@history@@<span>看這局回顧</span></button>
<button type="button" class="tbtn" onClick="{{goTo.home}}">回到首頁</button>
</div>
</div>
</div>
</sc-if>
<sc-if value="{{dialogs.clear}}" hint-placeholder-val="{{false}}">
<div class="layer"><button type="button" class="scrimbg" aria-label="取消" onClick="{{closeDialog}}"></button>
<div class="group dialog" role="dialog" aria-label="要清除所有紀錄嗎">
<span class="dicon warn">@@trash@@</span>
<h2 class="dtitle">要清除所有紀錄嗎？</h2>
<p class="dmsg">所有遊戲紀錄（包括遊戲回顧）、勝率和最佳時間都會永久刪除，無法復原。未完成的遊戲和設定會保留。</p>
<div class="dbtns">
<button type="button" class="btn danger" onClick="{{closeDialog}}">清除所有紀錄</button>
<button type="button" class="tbtn" onClick="{{closeDialog}}">取消</button>
</div>
</div>
</div>
</sc-if>
<sc-if value="{{dialogs.reset}}" hint-placeholder-val="{{false}}">
<div class="layer"><button type="button" class="scrimbg" aria-label="取消" onClick="{{closeDialog}}"></button>
<div class="group dialog" role="dialog" aria-label="清空盤面">
<span class="dicon warn">@@rotate@@</span>
<h2 class="dtitle">清空盤面？</h2>
<p class="dmsg">你輸入的數字會全部清除。</p>
<div class="dbtns">
<button type="button" class="btn danger" onClick="{{walk.reset}}">清空</button>
<button type="button" class="tbtn" onClick="{{closeDialog}}">取消</button>
</div>
</div>
</div>
</sc-if>
<sc-if value="{{dialogs.unknown}}" hint-placeholder-val="{{false}}">
<div class="layer"><button type="button" class="scrimbg" aria-label="返回修改" onClick="{{closeDialog}}"></button>
<div class="group dialog" role="dialog" aria-label="無法確認題目">
<span class="dicon">@@info@@</span>
<h2 class="dtitle">無法確認題目</h2>
<p class="dmsg">這題空格太多，無法確認是否只有一個解，解題結果可能不完整</p>
<div class="dbtns">
<button type="button" class="btn primary" onClick="{{walk.example}}">仍要解題</button>
<button type="button" class="tbtn" onClick="{{closeDialog}}">返回修改</button>
</div>
</div>
</div>
</sc-if>
<sc-if value="{{hasToast}}" hint-placeholder-val="{{false}}"><span class="toast" role="status">{{toast}}</span></sc-if>'''
