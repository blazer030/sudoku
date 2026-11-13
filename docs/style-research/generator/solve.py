import json, itertools
P='530070000600195000098000060800060003400803001700020006060000280000419005000080079'
S='534678912672195348198342567859761423426853791713924856961537284287419635345286179'
seed={2:4,10:7,18:1,21:3,28:5,40:5,54:9,70:3,74:5}
def peers(i):
    r,c=divmod(i,9); out=set()
    for k in range(81):
        rr,cc=divmod(k,9)
        if k!=i and (rr==r or cc==c or (rr//3==r//3 and cc//3==c//3)): out.add(k)
    return out
PEERS=[peers(i) for i in range(81)]
def units():
    U=[]
    for r in range(9): U.append(('row',r,[r*9+c for c in range(9)]))
    for c in range(9): U.append(('col',c,[r*9+c for r in range(9)]))
    for b in range(9):
        br,bc=divmod(b,3); U.append(('box',b,[(br*3+r)*9+bc*3+c for r in range(3) for c in range(3)]))
    return U
U=units()
def cands(vals):
    C=[]
    for i in range(81):
        if vals[i]: C.append(set()); continue
        C.append({d for d in range(1,10) if all(vals[p]!=d for p in PEERS[i])})
    return C
vals=[int(ch) for ch in P]
for k,v in seed.items(): vals[k]=v
C=cands(vals)
def singles(vals,C):
    out=[]
    for i in range(81):
        if len(C[i])==1: out.append(('naked',i,next(iter(C[i]))))
    for kind,n,cells in U:
        for d in range(1,10):
            spots=[i for i in cells if d in C[i]]
            if len(spots)==1: out.append(('hidden',spots[0],d,kind,n))
    return out
print('singles now', singles(vals,C)[:10])
# pointing: box b, digit d, spots all in one row/col -> eliminate outside box in that row/col
found=[]
for kind,b,cells in U:
    if kind!='box': continue
    for d in range(1,10):
        spots=[i for i in cells if d in C[i]]
        if len(spots)<2: continue
        rows={i//9 for i in spots}; cols={i%9 for i in spots}
        for lk,ls in (('row',rows),('col',cols)):
            if len(ls)!=1: continue
            l=next(iter(ls))
            line=[r*9+l for r in range(9)] if lk=='col' else [l*9+c for c in range(9)]
            elim=[i for i in line if i not in cells and d in C[i]]
            if not elim: continue
            C2=[set(s) for s in C]
            for i in elim: C2[i].discard(d)
            newn=[i for i in elim if len(C2[i])==1 and len(C[i])>1]
            found.append((b,d,lk,l,spots,elim,newn,[sorted(C[i]) for i in elim]))
for f in found: print('pointing',f)

vals=[int(ch) for ch in P]
order=[]
while 0 in vals:
    C=cands(vals); s=singles(vals,C)
    nk=[x for x in s if x[0]=='naked']
    pick = nk[0] if nk else s[0]
    if pick[0]=='naked': order.append([pick[1],pick[2],'naked',None,None])
    else: order.append([pick[1],pick[2],'hidden',pick[3],pick[4]])
    vals[pick[1]]=pick[2]
    assert S[pick[1]]==str(pick[2])
print(len(order), sum(1 for o in order if o[2]=='hidden'))
# interleave some hidden singles near the start for variety: prefer hidden when available every 3rd step
vals=[int(ch) for ch in P]; order=[]; n=0
while 0 in vals:
    C=cands(vals); s=singles(vals,C)
    nk=[x for x in s if x[0]=='naked']; hd=[x for x in s if x[0]=='hidden']
    pick = hd[0] if (hd and n%3==1) or not nk else nk[0]
    order.append([pick[1],pick[2],pick[0],pick[3] if pick[0]=='hidden' else None,pick[4] if pick[0]=='hidden' else None]); vals[pick[1]]=pick[2]; n+=1
print(len(order), sum(1 for o in order if o[2]=='hidden'), order[:6])
json.dump(order,open('solveorder.json','w'))
