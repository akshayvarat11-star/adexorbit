import os
from lg import *
for d in ("svg","png","preview"): os.makedirs(d,exist_ok=True)
SQ=RX*2/0.80; SQV=(-SQ/2,-SQ/2,SQ,SQ)
for k,(r,t,n,rb) in THEMES.items():
    S=Scene(); symbol(S,r,t,n)
    open(f"svg/adexorbit_symbol_{k}.svg","w").write(S.svgstr(SQV,3000))
    S.render(SQV,3000).save(f"png/adexorbit_symbol_{k}_3000.png")
    S=Scene(); vb=wordmark(S,r,t,n,rb); vb=pad(vb,40)
    open(f"svg/adexorbit_wordmark_{k}.svg","w").write(S.svgstr(vb,4000))
    S.render(vb,4000).save(f"png/adexorbit_wordmark_{k}_4000w.png")
    S.render(vb,1200).save(f"png/adexorbit_wordmark_{k}_email-signature_1200w.png")
print("ok")
