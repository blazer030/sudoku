# Per-style choices for round two: which modes and themes a style keeps, how its new screens look,
# and the celebration drawn behind the game-complete card.

PIXEL_FRAME = '0 -4px 0 0 var(--s0),0 4px 0 0 var(--s0),-4px 0 0 0 var(--s0),4px 0 0 0 var(--s0)'

CONFIG = {
    'Pixel': {
        'key': 'pixel', 'name': '8-bit 電玩',
        'modes': [('light', '掌機'), ('dark', '紅白機')], 'defaultMode': 'light',
        'themes': False,
        'iconNote': '數獨盤當遊戲畫面：淺色是經典掌機的黃綠色，深色是 NES 配色加星空',
        'tip': '點數字鍵看填入特效',
    },
    'Cyber': {
        'key': 'cyber', 'name': '賽博龐克',
        'modes': [('dark', '深色')], 'defaultMode': 'dark',
        'themes': False, 'fixedNote': '只有深色：霓虹要在暗處才亮得起來',
        'strip': ['#07070D', '#0E0F1C', '#FF2BD6', '#00F0FF', '#FCEE0A'],
        'iconNote': '固定一款霓虹圖示',
        'tip': '點數字鍵看訊號干擾',
    },
    'Ink': {
        'key': 'ink', 'name': '水墨和紙',
        'modes': [('light', '淺色')], 'defaultMode': 'light',
        'themes': False, 'fixedNote': '只有淺色：墨要落在白紙上才有味道',
        'strip': ['#F2ECDF', '#1E1B16', '#5C554A', '#2C3E5C', '#B3261E'],
        'iconNote': '固定一款：一筆圓相加朱紅印章',
        'tip': '點數字鍵看墨暈開',
    },
    'Chalk': {
        'key': 'chalk', 'name': '黑板粉筆',
        'modes': [('light', '白板'), ('dark', '黑板')], 'defaultMode': 'dark',
        'themes': False, 'fixedNote': '粉筆和麥克筆的顏色是固定的',
        'strip': ['#2E4B3C', '#F4F1E8', '#F7C873', '#F6A5BC', '#A6D8F2'],
        'iconNote': '黑板和白板各一款',
        'tip': '點數字鍵看粉筆寫字',
    },
    'Blueprint': {
        'key': 'blueprint', 'name': '藍圖工程',
        'modes': [('light', '製圖紙'), ('dark', '藍曬圖')], 'defaultMode': 'dark',
        'themes': True,
        'iconNote': '一款製圖圖示，跟著紙色和製圖紙／藍曬圖換顏色',
        'tip': '點數字鍵看繪圖筆描線',
    },
    'Aurora': {
        'key': 'aurora', 'name': '極光玻璃',
        'modes': [('light', '晨光'), ('dark', '夜空')], 'defaultMode': 'dark',
        'themes': True,
        'iconNote': '一款玻璃圖示，極光跟著主題色和晨光／夜空換',
        'tip': '點數字鍵看柔光脈衝',
    },
}

CELEBRATE = {
    'Pixel': '<div class="celebrate" aria-hidden="true"><div class="pxstars"></div><span class="clear">STAGE CLEAR</span></div>',
    'Cyber': '<div class="celebrate" aria-hidden="true"><div class="hudring"></div><span class="clear">// MISSION COMPLETE</span></div>',
    'Ink': '<div class="celebrate" aria-hidden="true"><span class="bigseal">過關</span><span class="wash w1"></span><span class="wash w2"></span></div>',
    'Chalk': '<div class="celebrate" aria-hidden="true"><svg class="doodles" viewBox="0 0 390 844" preserveAspectRatio="none"><g fill="none" stroke-linecap="round" stroke-width="3"><path class="d1" d="M60 120 l8 22 22 2 -18 14 7 22 -19 -13 -19 13 7 -22 -18 -14 22 -2z"/><path class="d2" d="M310 96 l6 16 17 1 -13 11 5 16 -15 -10 -14 10 5 -16 -13 -11 17 -1z"/><path class="d3" d="M40 700 q30 -40 60 0 t60 0"/><path class="d1" d="M300 720 l40 -30 M310 740 l46 -10 M318 760 l40 12"/></g></svg><span class="clear">好棒！</span></div>',
    'Blueprint': '<div class="celebrate" aria-hidden="true"><span class="stamp">核可<small>APPROVED · REV 2.2</small></span></div>',
    'Aurora': '<div class="celebrate" aria-hidden="true"><span class="ring r1"></span><span class="ring r2"></span><span class="ring r3"></span></div>',
}

ADDON = {
'Pixel': '''
.art{--err:var(--s0)}.m-dark{--err:#F83800}
.dialog,.hmenu,.ppanel,.intro{box-shadow:''' + PIXEL_FRAME + ''',8px 8px 0 0 var(--shadow)}
.dicon,.trophy,.lchip,.ichip,.exb,.steptag,.newrec,.playb,.navb,.dchip,.toast,.mopt,.aiw,.strip,.lchip.gave{border-radius:0}
.dicon,.trophy,.lchip,.ichip,.dicon.warn,.lchip.gave{background:var(--s0);color:var(--s3)}
.m-dark .trophy{background:var(--hi);color:#000000}
.trophy{animation:blink 1s steps(1) infinite}
.dtitle{letter-spacing:2px}
.steptag{background:transparent;color:var(--s0);box-shadow:inset 0 0 0 2px var(--s0)}
.steptag.final,.newrec,.pill.hintpill{background:var(--s0);color:var(--s3)}
.m-dark .steptag.final,.m-dark .newrec,.m-dark .pill.hintpill{background:var(--hi);color:#000000;box-shadow:none}
.dots i{border-radius:0;background:var(--s2)}.dots i.past{background:var(--s0);opacity:.5}.dots i.now{background:var(--s0)}
.m-dark .dots i{background:#3C3C3C}.m-dark .dots i.now{background:var(--hi)}
.prog{border-radius:0;height:12px;background:transparent;box-shadow:inset 0 0 0 2px var(--s0)}
.prog i{margin:3px;height:6px;border-radius:0;background:repeating-linear-gradient(90deg,var(--s0) 0 6px,transparent 6px 8px)}
.m-dark .prog i{background:repeating-linear-gradient(90deg,var(--hi) 0 6px,transparent 6px 8px)}
.playb{background:var(--s0);color:var(--s3)}.m-dark .playb{background:var(--hi);color:#000000}
.navb{color:var(--s0)}
.btn.ghost,.btn.sec{background:var(--s3);color:var(--s0);box-shadow:''' + PIXEL_FRAME + '''}
.btn.danger{background:var(--s0);color:var(--s3)}
.toast{background:var(--s0);color:var(--s3);font-size:13px}
.statnum{font-size:20px}.dstats .statnum{font-size:22px}
.dst b,.lside b{font-size:11px}.count{font-size:10px}.dchip{font-size:12px}
.cell.hscope{background-image:repeating-conic-gradient(var(--s2) 0 25%,transparent 0 50%);background-size:4px 4px}
.cell.hpat{background:var(--s2)}
.cell.hans{background:var(--s2);box-shadow:inset 0 0 0 3px var(--s0)}
.m-dark .cell.hscope{background-image:repeating-conic-gradient(#1E1E3C 0 25%,transparent 0 50%)}
.m-dark .cell.hpat{background:#1E1E3C}
.m-dark .cell.hans{background:#0058F8;box-shadow:inset 0 0 0 3px var(--hi)}
.nt.cand{color:var(--s0)}.m-dark .nt.cand{color:var(--hi)}
.nt.emph{background:var(--s0);color:var(--s3);border-radius:0}
.m-dark .nt.emph{background:var(--hi);color:#000000}
.nt.elim{color:var(--err)}
.layer .scrimbg{background:repeating-conic-gradient(rgba(0,0,0,.62) 0 25%,transparent 0 50%);background-size:4px 4px}
.mopt .ic{color:currentColor}.mopt.reveal{background:var(--s0);color:var(--s3)}
.m-dark .mopt.reveal{background:var(--hi);color:#000000}
.mdiv{height:2px;background:var(--s0)}
.drow,.centry + .centry{border-top:2px dotted var(--s0)}
.aiw{box-shadow:0 0 0 2px var(--s0),4px 4px 0 0 var(--shadow)}
.tgi{color:currentColor}
.exb{background:var(--s3);color:var(--s0);box-shadow:''' + PIXEL_FRAME + '''}
.sec{letter-spacing:2px}
.apptag{border-radius:0;background:var(--s0);color:var(--s3)}
.pxstars{position:absolute;inset:0;background-image:radial-gradient(#F8B800 2px,transparent 2.4px),radial-gradient(#3CBCFC 2px,transparent 2.4px),radial-gradient(#F83800 2px,transparent 2.4px),radial-gradient(#58D854 2px,transparent 2.4px);background-size:83px 71px,131px 97px,107px 119px,149px 89px;background-position:11px 19px,47px 61px,73px 7px,23px 43px;animation:blink .5s steps(1) infinite}
.celebrate .clear{position:absolute;left:0;right:0;top:64px;text-align:center;font-family:'Press Start 2P',monospace;font-size:18px;letter-spacing:2px;color:#F8B800;text-shadow:3px 3px 0 #F83800;animation:blink 1s steps(1) infinite}
''',
'Cyber': '''
.m-dark{--err:#FF4D6D}.m-light{--err:#C2002F}
.btn.sec,.btn.ghost,.btn.danger,.pill.hintpill{background:transparent;box-shadow:none;filter:none}
.btn.sec,.btn.ghost{--edgex:var(--edge);--fill:var(--panel);color:var(--fg);letter-spacing:.15em;font-weight:700}
.btn.danger{--edgex:var(--err);--fill:var(--deep-err);color:var(--err)}
.pill.hintpill{--edgex:var(--yel);--fill:var(--deep-yel);color:var(--yel)}
.dicon,.trophy,.lchip,.ichip,.exb,.steptag,.playb,.dchip,.aiw{border-radius:0;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)}
.trophy{background:rgba(252,238,10,.12);color:var(--yel);filter:drop-shadow(0 0 12px rgba(252,238,10,.45))}
.dtitle{letter-spacing:.12em;text-shadow:2px 0 var(--mag),-2px 0 var(--cyan)}
.sec{font-family:var(--mono);font-weight:400;letter-spacing:.3em;color:var(--cyan)}
.sec::before{content:'// '}
.steptag{letter-spacing:.1em}
.steptag.final{background:var(--deep);color:var(--mag-ink);box-shadow:none;filter:drop-shadow(0 0 8px var(--acc))}
.playb{background:var(--deep);color:var(--mag-ink);filter:drop-shadow(0 0 8px var(--soft))}
.dots i{border-radius:0;transform:skewX(-20deg)}.dots i.now{box-shadow:0 0 8px var(--acc)}
.prog{border-radius:0;height:6px;background:rgba(0,240,255,.15)}
.prog i{background:linear-gradient(90deg,var(--cyan),var(--mag));box-shadow:0 0 10px var(--mag)}
.navb{border-radius:0;color:var(--cyan)}
.layer .scrimbg{background:repeating-linear-gradient(180deg,rgba(0,240,255,.05) 0 1px,transparent 1px 3px),rgba(3,3,10,.74)}
.toast{border-radius:0;background:var(--panel);color:var(--cyan);font-family:var(--mono);box-shadow:inset 0 0 0 1px var(--edge),0 0 16px rgba(0,240,255,.25)}
.cell.hscope{background:rgba(0,240,255,.08)}
.cell.hpat{background:rgba(255,43,214,.18)}
.cell.hans{background:rgba(252,238,10,.12);box-shadow:inset 0 0 0 1.5px var(--yel)}
.nt.cand{color:var(--cyan)}.nt.emph{background:var(--deep);color:var(--mag-ink);border-radius:0}.nt.elim{color:var(--err)}
.mopt{border-radius:0;font-family:var(--font-body)}.mopt.reveal{color:var(--mag-ink)}
.mdiv{background:var(--edge)}
/* Same look as the hint-mode pill: yellow edge, deep yellow fill */
.newrec{position:relative;isolation:isolate;--cut:6px;background:transparent;border-radius:0;color:var(--yel);font-size:14px;letter-spacing:.15em;padding:6px 16px}
.newrec::before{content:'';position:absolute;inset:0;z-index:-1;background:var(--yel);clip-path:polygon(var(--cut) 0,100% 0,100% calc(100% - var(--cut)),calc(100% - var(--cut)) 100%,0 100%,0 var(--cut))}
.newrec::after{content:'';position:absolute;inset:1px;z-index:-1;background:var(--deep-yel);clip-path:polygon(calc(var(--cut) - .5px) 0,100% 0,100% calc(100% - calc(var(--cut) - .5px)),calc(100% - calc(var(--cut) - .5px)) 100%,0 100%,0 calc(var(--cut) - .5px))}
.drow,.centry + .centry{border-top:1px dashed var(--edge)}
.statnum{font-weight:900;letter-spacing:.04em}
.statnum.acc,.lside b{color:var(--mag-ink);text-shadow:0 0 10px rgba(255,43,214,.5)}
.lchip.gave{background:rgba(255,77,109,.14)}
.aiw{box-shadow:none;filter:drop-shadow(0 0 10px rgba(255,43,214,.45))}
.exb{background:var(--soft);color:var(--acc);letter-spacing:.15em}
.apptag{border-radius:0;font-family:var(--mono)}
.hudring{position:absolute;left:50%;top:50%;width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;border:1px dashed rgba(0,240,255,.35);box-shadow:0 0 0 40px rgba(255,43,214,.04),inset 0 0 60px rgba(255,43,214,.2);animation:spin 18s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.celebrate .clear{position:absolute;left:0;right:0;top:70px;text-align:center;font-family:var(--mono);font-size:16px;letter-spacing:.3em;color:var(--yel);text-shadow:0 0 12px rgba(252,238,10,.7);animation:tglitch 2.6s steps(1,end) infinite}
''',
'Ink': '''
.art{--err:#A0281E}
.dialog,.hmenu,.ppanel,.intro{background:#FBF7EE;border:1px solid var(--line);box-shadow:0 18px 40px -20px rgba(60,40,10,.35)}
.layer .scrimbg{background:rgba(30,27,22,.42)}
.dicon,.ichip,.lchip{background:transparent;color:var(--seal-ink);box-shadow:inset 0 0 0 1.5px var(--seal-ink);border-radius:50%}
.dicon.warn{box-shadow:inset 0 0 0 1.5px var(--err)}
.lchip.gave{background:transparent;box-shadow:inset 0 0 0 1.5px var(--fg2);color:var(--fg2)}
.trophy{background:var(--seal);color:var(--on-seal);border-radius:6px 3px 7px 4px;transform:rotate(-4deg)}
.dtitle{font-weight:400;font-size:28px;letter-spacing:.12em}
.dtitle.big{font-size:40px}
.steptag{background:transparent;border:1.5px solid var(--seal-ink);border-radius:4px 2px 5px 3px;color:var(--seal-ink);letter-spacing:.15em;font-weight:600}
.steptag.final{background:var(--seal);border-color:var(--seal);color:var(--on-seal);transform:rotate(-2deg)}
.dots i{border-radius:50%}.dots i.now{width:8px;background:var(--seal);transform:scale(1.4)}.dots i.past{background:var(--fg);opacity:.5}
.prog{height:4px}.prog i{background:var(--fg);border-radius:3px 1px 4px 1px}
.playb{background:var(--seal);color:var(--on-seal);border-radius:48% 52% 50% 50%/52% 48% 52% 48%}
.btn.sec,.btn.ghost{background:transparent;box-shadow:inset 0 0 0 1px var(--line2);letter-spacing:.2em}
.btn.danger{background:var(--err);box-shadow:none}
.statnum{font-style:italic;font-weight:600;font-size:32px}
.sec{font-family:var(--font-body);letter-spacing:.3em}
.cell.hpat{background:color-mix(in srgb,var(--seal) 10%,transparent)}
.cell.hans{background:transparent;box-shadow:none}
.cell.hans::after{content:'';position:absolute;inset:3px;z-index:4;border-radius:50%;border:2.6px solid var(--seal);border-top-color:transparent;border-left-width:1.2px;border-bottom-width:3.2px;transform:rotate(-28deg);pointer-events:none}
.nt.cand{color:var(--entry);font-style:italic}
.nt.emph{background:none;color:var(--seal-ink);box-shadow:inset 0 0 0 1px var(--seal-ink)}
.nt.elim{color:var(--seal-ink)}
.toast{border-radius:4px 2px 5px 3px;letter-spacing:.1em}
.pill.hintpill{background:var(--seal);border-color:var(--seal);color:var(--on-seal)}
.newrec{background:transparent;box-shadow:inset 0 0 0 1.5px var(--seal-ink);color:var(--seal-ink);border-radius:3px;transform:rotate(-3deg);letter-spacing:.15em}
.mopt.reveal{color:var(--seal-ink)}
.exb{background:transparent;box-shadow:inset 0 0 0 1px var(--line2);color:var(--fg);letter-spacing:.2em}
.drow,.centry + .centry{border-top:1px dotted var(--line2)}
.apptag{background:transparent;box-shadow:inset 0 0 0 1px var(--seal-ink);border-radius:3px}
.bigseal{position:absolute;left:50%;top:48px;margin-left:-62px;display:grid;place-items:center;width:124px;height:124px;background:var(--seal);color:var(--on-seal);font-family:'Noto Serif TC','Songti TC',serif;font-weight:900;font-size:44px;line-height:1;writing-mode:vertical-rl;border-radius:10px 6px 12px 7px;transform:rotate(-8deg);box-shadow:inset 0 0 0 4px var(--seal),inset 0 0 0 7px var(--on-seal);animation:stamp .5s cubic-bezier(.2,.8,.2,1) both}
@keyframes stamp{0%{opacity:0;transform:rotate(-8deg) scale(1.8)}100%{opacity:.92;transform:rotate(-8deg) scale(1)}}
.wash{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(30,27,22,.18),transparent 66%)}
.wash.w1{left:-80px;bottom:60px;width:300px;height:300px}.wash.w2{right:-90px;top:220px;width:260px;height:260px}
''',
'Chalk': '''
.m-dark{--err:#FF9E9E}.m-light{--err:#C62828}
.dialog,.hmenu,.ppanel,.intro{border:2px solid var(--line);border-radius:var(--wob)}
.m-dark .dialog,.m-dark .hmenu,.m-dark .ppanel{background:#30503F}
.m-light .dialog,.m-light .hmenu,.m-light .ppanel{background:#FFFFFF}
.m-dark .layer .scrimbg{background:rgba(10,20,15,.6)}.m-light .layer .scrimbg{background:rgba(31,35,40,.35)}
.dicon,.trophy,.lchip,.ichip{background:transparent;border:2px solid var(--acc);border-radius:48% 52% 45% 55%/55% 45% 52% 48%;color:var(--acc)}
.dicon.warn,.lchip.gave{border-color:var(--err);color:var(--err);background:transparent}
.dtitle,.statnum,.trophy .ic,.celebrate svg,.celebrate .clear{filter:var(--chalkf)}
.dtitle{font-size:26px}.dtitle.big{font-size:36px;transform:rotate(-2deg)}
.statnum{font-weight:400;font-size:38px}.dstats .statnum{font-size:40px}
.dst b,.lside b,.count{font-family:var(--font-num);font-weight:400;font-size:19px}
.steptag{background:transparent;border:2px solid var(--acc);border-radius:45% 55% 50% 50%/60% 40% 60% 40%;color:var(--acc)}
.steptag.final{background:var(--soft)}
.dots i{border-radius:50%;background:transparent;box-shadow:inset 0 0 0 1.5px var(--line2)}
.dots i.now{width:10px;height:10px;background:var(--acc);box-shadow:none}.dots i.past{background:var(--line2);opacity:.6}
.prog{height:8px;background:transparent;border-radius:0;border-bottom:2px dashed var(--line2)}
.prog i{height:5px;background:var(--acc);border-radius:3px;filter:var(--chalkf)}
.playb{background:transparent;border:2px solid var(--acc);color:var(--acc)}
.btn.sec,.btn.ghost{background:transparent;box-shadow:none;border:2px solid var(--line);border-radius:var(--wob);color:var(--fg)}
.btn.danger{background:var(--err);color:#1F2328}
.cell.hans{background:transparent;box-shadow:none}
.cell.hans::after{content:'';position:absolute;inset:2px;z-index:4;pointer-events:none;border:2.6px solid var(--acc);border-radius:48% 52% 45% 55%/55% 45% 52% 48%;transform:rotate(-9deg);filter:var(--chalkf)}
.nt.cand{color:var(--acc)}.nt.emph{background:none;color:var(--acc);box-shadow:inset 0 0 0 1.5px var(--acc)}.nt.elim{color:var(--err)}
.toast{border-radius:var(--wob)}
.pill.hintpill{background:var(--acc);color:var(--on-acc);border-color:var(--acc)}
.newrec{background:transparent;color:var(--acc);border:2px solid var(--acc);border-radius:50%/60%;transform:rotate(-4deg)}
.mopt.reveal{color:var(--acc)}.mdiv{height:0;border-top:2px dashed var(--line2);background:none}
.drow,.centry + .centry{border-top:1.5px dashed var(--line2)}
.exb{background:transparent;border:2px solid var(--line);border-radius:var(--wob);color:var(--fg)}
.sec{font-size:14px;letter-spacing:.1em}
.apptag{background:transparent;border:1.5px solid var(--acc)}
.doodles{position:absolute;inset:0;width:100%;height:100%}
.doodles .d1{stroke:#F7C873}.doodles .d2{stroke:#F6A5BC}.doodles .d3{stroke:#A6D8F2}
.m-light .doodles .d1{stroke:#B04A00}.m-light .doodles .d2{stroke:#C2185B}.m-light .doodles .d3{stroke:#1D5FC2}
.doodles path{stroke-dasharray:400;stroke-dashoffset:400;animation:doodle 1.2s .2s ease-out forwards}
@keyframes doodle{to{stroke-dashoffset:0}}
.celebrate .clear{position:absolute;left:0;right:0;top:60px;text-align:center;font-family:var(--font-display);font-size:40px;font-weight:700;color:#F4F1E8;transform:rotate(-4deg)}
.m-light .celebrate .clear{color:#1F2328}
''',
'Blueprint': '''
.m-dark{--err:#FF8A80}.m-light{--err:#C0392B}
.dialog,.hmenu,.ppanel,.intro{background:var(--bg)}
.layer .scrimbg{background:color-mix(in srgb,var(--bg) 72%,transparent)}
.dicon,.lchip,.ichip{background:transparent;box-shadow:inset 0 0 0 1px var(--fg);border-radius:0;color:var(--fg)}
.dicon.warn,.lchip.gave{box-shadow:inset 0 0 0 1px var(--err);background:transparent}
.trophy{background:transparent;border:1.5px dashed var(--acc);color:var(--acc)}
.dtitle{font-weight:500;letter-spacing:.2em}
.statnum{font-weight:500}
.steptag{background:transparent;box-shadow:inset 0 0 0 1px var(--fg);border-radius:0;color:var(--fg);letter-spacing:.1em;font-weight:500}
.steptag.final{background:var(--acc);box-shadow:none;color:var(--on-acc)}
.dots i{border-radius:0;background:transparent;box-shadow:inset 0 0 0 1px var(--fg2)}
.dots i.now{background:var(--acc);box-shadow:none}.dots i.past{background:var(--fg2);opacity:.5}
.prog{border-radius:0;height:12px;background:repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 10%);box-shadow:inset 0 0 0 1px var(--line)}
.prog i{border-radius:0;height:4px;margin-top:4px;background:var(--acc)}
.playb{border-radius:0;background:transparent;box-shadow:inset 0 0 0 1.5px var(--acc);color:var(--acc)}
.navb{border-radius:0}
.btn.sec,.btn.ghost{background:transparent;box-shadow:inset 0 0 0 1px var(--fg);color:var(--fg)}
.btn.danger{color:var(--bg)}
.cell.hans{background:var(--sel);box-shadow:none}
.cell.hans::after{content:'';position:absolute;inset:3px;z-index:4;border:1.5px solid var(--acc);pointer-events:none}
.nt.cand{color:var(--fg);font-weight:600}.nt.emph{background:var(--acc);color:var(--on-acc);border-radius:0}.nt.elim{color:var(--err)}
.toast{border-radius:0;font-family:var(--font-num);font-size:12px}
.pill.hintpill{background:var(--acc);color:var(--on-acc);border-color:var(--acc)}
.newrec{border-radius:0;background:transparent;color:var(--acc);box-shadow:inset 0 0 0 2px var(--acc);transform:rotate(-6deg);font-family:var(--font-num);letter-spacing:.1em}
.sec{font-family:var(--font-num);font-weight:500;letter-spacing:.2em}
.drow,.centry + .centry{border-top:1px solid var(--line)}
.mopt{border-radius:0}.mopt.reveal{color:var(--acc)}
.exb{border-radius:0;background:transparent;box-shadow:inset 0 0 0 1px var(--fg);color:var(--fg)}
.lside b{color:var(--fg)}
.apptag{border-radius:0;background:transparent;box-shadow:inset 0 0 0 1px var(--acc);color:var(--acc)}
.stamp{position:absolute;right:26px;top:58px;display:flex;flex-direction:column;align-items:center;padding:8px 14px;border:3px double var(--acc);color:var(--acc);font-size:30px;font-weight:700;letter-spacing:.3em;line-height:1.1;transform:rotate(-12deg);animation:stampin .45s cubic-bezier(.2,.8,.2,1) both}
.stamp small{font-family:var(--font-num);font-size:10px;font-weight:500;letter-spacing:.12em}
@keyframes stampin{0%{opacity:0;transform:rotate(-12deg) scale(1.6)}100%{opacity:1;transform:rotate(-12deg) scale(1)}}
''',
'Aurora': '''
.m-light{--err:#C2185B}.m-dark{--err:#FF6F91}
.layer .scrimbg{background:color-mix(in srgb,var(--bg) 45%,transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.dicon{box-shadow:0 0 30px color-mix(in srgb,var(--acc) 35%,transparent)}
.trophy{background:var(--acc);color:var(--on-acc);box-shadow:0 0 40px color-mix(in srgb,var(--acc) 60%,transparent)}
.steptag.final{box-shadow:0 0 16px color-mix(in srgb,var(--acc) 50%,transparent)}
.dots i.now{box-shadow:0 0 10px var(--acc)}
.prog{background:color-mix(in srgb,var(--fg) 10%,transparent)}
.prog i{background:linear-gradient(90deg,var(--a1),var(--acc))}
.playb{box-shadow:0 0 20px color-mix(in srgb,var(--acc) 50%,transparent)}
.btn.sec{border-radius:16px}
.btn.ghost{background:var(--glass);box-shadow:inset 0 0 0 1px var(--glass-edge);border-radius:16px}
.btn.danger{border-radius:16px}
.cell.hans{background:var(--soft);box-shadow:0 0 0 2px var(--acc),0 0 18px color-mix(in srgb,var(--acc) 60%,transparent);z-index:1}
.toast{background:var(--glass);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);color:var(--fg);border-radius:16px;box-shadow:inset 0 0 0 1px var(--glass-edge)}
.lchip,.ichip,.exb,.mopt{border-radius:14px}
.newrec{box-shadow:0 0 16px color-mix(in srgb,var(--acc) 55%,transparent)}
.ring{position:absolute;left:50%;top:50%;border-radius:50%;border:2px solid color-mix(in srgb,var(--acc) 70%,transparent);box-shadow:0 0 30px color-mix(in srgb,var(--a1) 50%,transparent);animation:ringout 2.4s ease-out infinite}
.ring.r1{width:200px;height:200px;margin:-100px 0 0 -100px}
.ring.r2{width:200px;height:200px;margin:-100px 0 0 -100px;animation-delay:.8s;border-color:color-mix(in srgb,var(--a2) 70%,transparent)}
.ring.r3{width:200px;height:200px;margin:-100px 0 0 -100px;animation-delay:1.6s;border-color:color-mix(in srgb,var(--a1) 70%,transparent)}
@keyframes ringout{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(2.6)}}
''',
}
