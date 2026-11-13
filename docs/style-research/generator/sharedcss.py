# Layout for the screens added in round two. Every style draws them through the same tokens
# (--card, --acc, --soft, --line, --err …), then its own add-on block in skins.py adjusts the look.

SHARED = r'''
.tools{display:flex;flex-direction:column;gap:8px}
.seg.tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-radius:18px}
.seg.tabs button{min-width:0;padding:0 4px;border-radius:14px}
.bar2{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:50px}
.modefixed{display:flex;align-items:center;gap:8px;height:50px;padding:0 18px;border-radius:999px;background:#FFFFFF;box-shadow:0 1px 3px rgba(20,20,20,.14);font:500 14px/1.3 -apple-system,'PingFang TC','Noto Sans TC',system-ui,sans-serif;color:#34322D}
.modefixed i{display:block;width:10px;height:10px;border-radius:50%}
.tiphint{font:13px/1.35 -apple-system,'PingFang TC','Noto Sans TC',system-ui,sans-serif;color:#5F5B53;text-align:right}
.scr{--err:#D7263D}
.ghead{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px}
.ghead > :first-child{justify-self:start}
.ghead > :last-child{justify-self:end}
.ghead .timer{min-width:0;justify-content:center}
.ghead .back{padding:0 8px 0 0}
.pill.hintpill{display:inline-flex;align-items:center;gap:6px;background:var(--acc);color:var(--on-acc)}
.pill .ic{width:14px;height:14px}
.layer{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;padding:24px}
.scrimbg{position:absolute;inset:0;border:0;padding:0;margin:0;background:rgba(0,0,0,.5);cursor:pointer}
.layer.menu{align-items:flex-end;padding-bottom:104px}
.layer.menu .scrimbg{background:rgba(0,0,0,.3)}
.layer.done .scrimbg{background:rgba(0,0,0,.62)}
.celebrate{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.group.dialog{position:relative;z-index:1;width:100%;max-width:342px;align-items:center;text-align:center;gap:14px;padding:28px 24px 20px}
.dicon,.trophy{display:flex;align-items:center;justify-content:center;flex:none;width:64px;height:64px;border-radius:calc(var(--radius) + 4px);background:var(--soft);color:var(--acc-ink)}
.dicon .ic{width:30px;height:30px}
.dicon.warn{background:color-mix(in srgb,var(--err) 14%,transparent);color:var(--err)}
.trophy{width:80px;height:80px;border-radius:50%}
.trophy .ic{width:40px;height:40px}
.dtitle{margin:0;font-family:var(--font-display);font-size:22px;font-weight:700;line-height:1.25}
.dtitle.big{font-size:28px}
.dsum{margin:0;font-size:15px;font-weight:600}
.dmsg{margin:0;font-size:14px;line-height:1.55;color:var(--fg2)}
.dbtns{display:flex;flex-direction:column;gap:8px;width:100%;margin-top:4px}
.dbtns .btn{height:52px}
.tbtn{display:flex;align-items:center;justify-content:center;gap:8px;height:44px;width:100%;border:0;background:transparent;cursor:pointer;font-size:15px;font-weight:600;color:var(--fg2)}
.tbtn.danger{color:var(--err)}
.tbtn:disabled{opacity:.4;cursor:default}
.btn.ghost{background:transparent;color:var(--fg);box-shadow:inset 0 0 0 1.5px var(--line)}
.btn.sec{background:color-mix(in srgb,var(--fg) 7%,transparent);color:var(--fg)}
.btn.danger{background:var(--err);color:#FFFFFF}
.pills{display:flex;gap:8px;justify-content:center;align-items:center}
.newrec{display:inline-flex;align-items:center;padding:4px 12px;border-radius:999px;background:var(--acc);color:var(--on-acc);font-size:13px;font-weight:700}
.dstats{display:grid;grid-template-columns:1fr 1fr;width:100%;padding:4px 0}
.dstats div{display:flex;flex-direction:column;align-items:center;gap:2px}
.dstats .statnum{font-size:32px}
.group.hmenu{position:relative;z-index:1;width:288px;gap:4px;padding:14px 14px 10px}
.mh{margin:0;font-size:15px;font-weight:700}
.ms{margin:0 0 4px;font-size:13px;color:var(--fg2)}
.mn{margin:0 0 4px;font-size:11px;color:var(--fg2);text-align:center}
.mopt{display:flex;align-items:center;gap:12px;width:100%;min-height:48px;padding:8px 10px;border:0;background:transparent;cursor:pointer;text-align:left;font-size:15px;font-weight:500;border-radius:12px}
.mopt .ic{flex:none;color:var(--acc-ink)}
.mopt.reveal{color:var(--acc-ink);font-weight:700}
.msub{display:block;font-size:12px;font-weight:400;color:var(--fg2);margin-top:2px}
.mdiv{width:100%;height:1px;border:0;margin:4px 0;background:var(--line)}
.toast{position:absolute;left:50%;bottom:104px;transform:translateX(-50%);z-index:40;padding:12px 16px;border-radius:12px;background:var(--fg);color:var(--bg);font-size:14px;white-space:nowrap;pointer-events:none}
.group.ppanel{gap:12px;padding:16px 16px 12px;flex:none;width:100%}
.prow{display:flex;align-items:center;justify-content:space-between;gap:8px}
.steptag{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:999px;background:var(--soft);color:var(--acc-ink);font-size:13px;font-weight:700;white-space:nowrap}
.steptag.final{background:var(--acc);color:var(--on-acc)}
.steptag .ic{width:15px;height:15px}
.tagic{display:flex}
.tagic > svg{display:none}
.k-grid .i-grid,.k-pencil .i-pencil,.k-eraser .i-eraser,.k-note .i-note,.k-bulb .i-bulb,.k-undo .i-undo,.k-trophy .i-trophy,.k-filter .i-filter,.k-penline .i-penline,.k-x .i-x{display:block}
.nav{display:flex;align-items:center;gap:4px}
.navb{width:36px;height:36px;display:flex;align-items:center;justify-content:center;border:0;padding:0;border-radius:50%;background:transparent;cursor:pointer;color:var(--fg)}
.navb:disabled{opacity:.25;cursor:default}
.navb .ic{width:18px;height:18px}
.navb.prev .ic{transform:scaleX(-1)}
.dots{display:flex;align-items:center;gap:5px}
.dots i{display:block;width:8px;height:8px;border-radius:4px;background:var(--line)}
.dots i.past{background:var(--acc);opacity:.4}
.dots i.now{width:20px;background:var(--acc)}
.count{font-family:var(--font-num);font-size:13px;color:var(--fg2);min-width:56px;text-align:center}
.expl{margin:0;font-size:14.5px;line-height:1.6;min-height:70px;text-align:left}
.expl.short{min-height:24px}
.pbtns{display:flex;gap:10px}
.pbtns .btn{height:52px;font-size:16px}
.pbtns .sec{flex:1}
.pbtns .primary{flex:1.6}
.dchip{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;padding:0 6px;border-radius:8px;background:color-mix(in srgb,var(--on-acc) 18%,transparent);font-family:var(--font-num)}
.cap{display:flex;align-items:center;justify-content:center;gap:6px;margin:0;font-size:11px;color:var(--fg2)}
.cap .ic{width:13px;height:13px}
.playrow{display:flex;align-items:center;gap:12px}
.playb{flex:none;width:44px;height:44px;border-radius:50%;border:0;display:flex;align-items:center;justify-content:center;background:var(--acc);color:var(--on-acc);cursor:pointer}
.playb .ic{width:20px;height:20px}
.prog{position:relative;flex:1;height:8px;border-radius:4px;background:var(--line);overflow:hidden}
.prog i{display:block;height:100%;background:var(--acc);border-radius:inherit}
.cell.hscope{background:var(--peer)}
.cell.hpat{background:var(--same)}
.cell.hans{background:var(--soft);box-shadow:inset 0 0 0 2px var(--acc-ink)}
.nt.cand{color:var(--acc-ink);font-weight:700}
.nt.emph{color:var(--on-acc);background:var(--acc);border-radius:50%;font-weight:700}
.nt.elim{color:var(--err);text-decoration:line-through;text-decoration-thickness:1.5px}
.callout.off,.hudtag.off{display:none}
.sec{margin:8px 2px -6px;font-size:12px;font-weight:700;letter-spacing:.12em;color:var(--fg2)}
.ov3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.group.ovc{align-items:center;gap:4px;padding:14px 6px}
.statnum{font-family:var(--font-num);font-size:28px;font-weight:700;line-height:1.1}
.acc{color:var(--acc-ink)}
.statcap{font-size:12px;color:var(--fg2);text-align:center}
.group.drows{padding:4px 14px}
.drow{display:flex;align-items:center;gap:8px;min-height:62px;border-top:1px solid var(--line)}
.drow:first-child{border-top:0}
.dname{width:50px;flex:none;font-size:16px;font-weight:600}
.dst{flex:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.dst span{display:flex;flex-direction:column;align-items:center;gap:3px}
.dst b{font-family:var(--font-num);font-size:15px;font-weight:700}
.dst small{font-size:11px;color:var(--fg2)}
.segc.four{grid-template-columns:repeat(4,minmax(0,1fr))}
.segc.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.lrows{display:flex;flex-direction:column;gap:8px}
.group.lrow{flex-direction:row;align-items:center;gap:12px;padding:12px 14px;width:100%;border:0;cursor:pointer;text-align:left;font:inherit;color:inherit}
.lchip{flex:none;width:36px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:10px;background:var(--soft);color:var(--acc-ink)}
.lchip .ic{width:18px;height:18px}
.lchip.gave{background:color-mix(in srgb,var(--err) 12%,transparent);color:var(--err)}
.lmain,.lside{display:flex;flex-direction:column;gap:3px}
.lmain{flex:1;min-width:0}
.lmain b{font-size:14px;font-weight:700}
.lmain small,.lside small{font-size:11px;color:var(--fg2);display:flex;align-items:center;gap:3px}
.lside{align-items:flex-end}
.lside b{font-family:var(--font-num);font-size:14px;font-weight:700;color:var(--acc-ink)}
.lside b.gave{color:var(--err);font-family:var(--font-body)}
.lside .ic{width:11px;height:11px}
.lrow > .ic{color:var(--fg2);width:18px;height:18px}
.review .rbody{flex:1;display:flex;flex-direction:column;gap:12px;min-height:0;padding:4px 0 20px}
.review .rbody > .group.lrow{cursor:default}
.mini{zoom:.9}
.walk .gap20{height:20px}
.group.intro{gap:14px;flex:none;width:100%}
.irow{display:flex;align-items:center;gap:12px;font-size:15px;line-height:1.45;text-align:left}
.ichip{flex:none;width:40px;height:40px;display:flex;align-items:center;justify-content:center;border-radius:12px;background:var(--soft);color:var(--acc-ink)}
.intro .btn{height:50px}
.intro .lab{margin:0}
.ex3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.exb{height:44px;border:0;border-radius:12px;background:var(--soft);color:var(--acc-ink);font-size:15px;font-weight:600;cursor:pointer}
.cav{display:flex;gap:8px;margin:0;font-size:12.5px;line-height:1.5;color:var(--fg2);text-align:left}
.cav .ic{flex:none;width:16px;height:16px;margin-top:2px}
.wtrow{display:flex;gap:10px;width:312px;align-self:center;margin-top:18px}
.wtrow .tbtn{width:auto;padding:0 14px;color:var(--fg)}
.wtrow .btn{flex:1;height:48px}
.stitle.mid{font-size:18px;font-weight:600}
.tgi{display:block;margin-bottom:4px;color:var(--acc-ink)}
.tgi .ic{width:20px;height:20px}
.tg.wide .tgi{display:none}
.fixedrow{display:flex;align-items:center;gap:12px;font-size:13px;color:var(--fg2);line-height:1.45}
.strip{display:flex;flex:none;border-radius:6px;overflow:hidden;box-shadow:0 0 0 1px var(--line)}
.strip i{display:block;width:14px;height:28px}
.aiblock{display:flex;align-items:center;gap:14px}
.aiw{flex:none;width:64px;height:64px;border-radius:16px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.22)}
.appicon{display:block;width:100%;height:100%}
.aitext{display:flex;flex-direction:column;gap:3px;text-align:left}
.aitext b{font-size:15px;font-weight:600}
.aitext small{font-size:12px;color:var(--fg2);line-height:1.45}
.group .tbtn.danger{margin-top:-4px}
.note12{margin:0 2px;font-size:12px;color:var(--fg2)}
.group.clog{gap:0;padding:4px 16px}
.centry{padding:14px 0}
.chead{display:flex;justify-content:space-between;align-items:baseline}
.chead b{font-size:15px;font-weight:700}
.chead span{font-size:13px;color:var(--fg2)}
.clist{margin:8px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:13px;line-height:1.55;color:var(--fg2)}
.apptag{display:inline-block;margin-left:6px;padding:0 6px;border-radius:999px;background:var(--soft);color:var(--acc-ink);font-size:10px;font-weight:700;line-height:16px;vertical-align:1px}
'''
