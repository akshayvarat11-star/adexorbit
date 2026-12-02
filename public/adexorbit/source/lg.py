import math
from PIL import Image, ImageDraw
NAVY="#0B1B3F"; BLUE="#1E6BFF"; CYAN="#22D3EE"
def hx(c): c=c.lstrip('#'); return tuple(int(c[i:i+2],16) for i in (0,2,4))

class Scene:
    def __init__(s): s.items=[]; s.svg=[]; s.tf=(0,0,1)
    def push(s,tx,ty,k):
        a,b,c=s.tf; s.tf=(a+tx*c,b+ty*c,c*k); s.svg.append(f'<g transform="translate({tx},{ty}) scale({k})">')
    def pop(s): s.svg.append('</g>')   # (single-level use only)
    def T(s,p): a,b,c=s.tf; return (a+p[0]*c,b+p[1]*c)
    def poly(s,pts,col):
        s.items.append(('f',[s.T(p) for p in pts],col))
        s.svg.append('<polygon points="%s" fill="%s"/>'%(" ".join(f"{x:.2f},{y:.2f}" for x,y in pts),col))
    def rect(s,x,y,w,h,col): s.poly([(x,y),(x+w,y),(x+w,y+h),(x,y+h)],col)
    def circle(s,cx,cy,r,col):
        pts=[(cx+r*math.cos(t*math.tau/90),cy+r*math.sin(t*math.tau/90)) for t in range(90)]
        s.items.append(('f',[s.T(p) for p in pts],col))
        s.svg.append(f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{r:.2f}" fill="{col}"/>')
    def stroke(s,pts,w,col,d,closed=False):
        s.items.append(('s',[s.T(p) for p in pts],w*s.tf[2],col,closed))
        s.svg.append(f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{w:.2f}" stroke-linejoin="miter" stroke-miterlimit="10"/>')
    def svgstr(s,vb,pw,bg=None):
        x,y,w,h=vb; ph=round(pw*h/w); b=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
        return f'<svg xmlns="http://www.w3.org/2000/svg" width="{pw}" height="{ph}" viewBox="{x:.2f} {y:.2f} {w:.2f} {h:.2f}">{b}{"".join(s.svg)}</svg>'
    def render(s,vb,pw,bg=None,SS=2):
        x,y,w,h=vb; k=pw*SS/w; W=pw*SS; H=round(h*k)
        im=Image.new("RGBA",(W,H),hx(bg)+(255,) if bg else (0,0,0,0)); dr=ImageDraw.Draw(im)
        tp=lambda p:((p[0]-x)*k,(p[1]-y)*k)
        for it in s.items:
            col=hx(it[-1] if it[0]=='f' else it[3])+(255,)
            if it[0]=='f': dr.polygon([tp(p) for p in it[1]],fill=col)
            else:
                _,pts,wd,_,closed=it; pts=[tp(p) for p in pts]; hw=wd*k/2
                q=[pts[0]]
                for p in pts[1:]:
                    if math.hypot(p[0]-q[-1][0],p[1]-q[-1][1])>1e-6: q.append(p)
                if closed and math.hypot(q[0][0]-q[-1][0],q[0][1]-q[-1][1])<1e-6: q.pop()
                n=len(q); nr=lambda a,b:(lambda L:(-(b[1]-a[1])/L,(b[0]-a[0])/L))(math.hypot(b[0]-a[0],b[1]-a[1]))
                L_=[];R2=[]
                for i in range(n):
                    if closed: n1=nr(q[i-1],q[i]); n2=nr(q[i],q[(i+1)%n])
                    elif i==0: n1=n2=nr(q[0],q[1])
                    elif i==n-1: n1=n2=nr(q[-2],q[-1])
                    else: n1=nr(q[i-1],q[i]); n2=nr(q[i],q[i+1])
                    dt=1+n1[0]*n2[0]+n1[1]*n2[1]; mx=(n1[0]+n2[0])/dt*hw; my=(n1[1]+n2[1])/dt*hw
                    L_.append((q[i][0]+mx,q[i][1]+my)); R2.append((q[i][0]-mx,q[i][1]-my))
                mask=Image.new("L",(W,H),0); md=ImageDraw.Draw(mask)
                if closed:
                    ar=lambda P:abs(sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))))
                    big,small=(L_,R2) if ar(L_)>ar(R2) else (R2,L_)
                    md.polygon(big,fill=255); md.polygon(small,fill=0)
                else: md.polygon(L_+R2[::-1],fill=255)
                im.paste(col[:3],mask=mask)
        im=im.convert("RGBa").resize((pw,round(h*pw/w)),Image.LANCZOS).convert("RGBA")
        return im

def arc(cx,cy,rx,ry,t0,t1,n=360):
    return [(cx+rx*math.cos(math.radians(t0+(t1-t0)*i/n)),cy+ry*math.sin(math.radians(t0+(t1-t0)*i/n))) for i in range(n+1)]
f2=lambda p:f"{p[0]:.2f},{p[1]:.2f}"

def A(S,x,y,w,h,d,c):
    a=d*.55; m=x+w/2
    S.poly([(x,y+h),(x+d*1.08,y+h),(m+a,y),(m-a,y)],c); S.poly([(x+w,y+h),(x+w-d*1.08,y+h),(m-a,y),(m+a,y)],c)
    S.rect(x+w*.2,y+h*.66,w*.6,d*.62,c)
def D(S,x,y,w,h,d,c):
    x0=x+d/2;y0=y+d/2;y1=y+h-d/2;R=(y1-y0)/2;xr=x+w-d/2-R
    pts=[(x0,y0),(xr,y0)]+arc(xr,(y0+y1)/2,R,R,-90,90)+[(x0,y1)]
    S.stroke(pts,d,c,f"M{x0:.2f},{y0:.2f} H{xr:.2f} A{R:.2f},{R:.2f} 0 0 1 {xr:.2f},{y1:.2f} H{x0:.2f} Z",True)
def E(S,x,y,w,h,d,c):
    t=d*.92; S.rect(x,y,d,h,c);S.rect(x,y,w,t,c);S.rect(x,y+h/2-t/2,w*.86,t,c);S.rect(x,y+h-t,w,t,c)
def X(S,x,y,w,h,d,c):
    k=d*1.25; S.poly([(x,y),(x+k,y),(x+w,y+h),(x+w-k,y+h)],c); S.poly([(x+w-k,y),(x+w,y),(x+k,y+h),(x,y+h)],c)
def bowl(S,x0,y0,xr,y1,d,c):
    R=(y1-y0)/2; pts=[(x0,y0),(xr,y0)]+arc(xr,(y0+y1)/2,R,R,-90,90)+[(x0,y1)]
    S.stroke(pts,d,c,f"M{x0:.2f},{y0:.2f} H{xr:.2f} A{R:.2f},{R:.2f} 0 0 1 {xr:.2f},{y1:.2f} H{x0:.2f}")
def R_(S,x,y,w,h,d,c):
    x0=x+d/2;y0=y+d/2;ym=y+h*.56;Rr=(ym-y0)/2
    S.rect(x,y,d,h,c); bowl(S,x0,y0,x+w-d/2-Rr,ym,d,c)
    S.poly([(x+w*.40,ym-d/2),(x+w*.40+d*1.2,ym-d/2),(x+w,y+h),(x+w-d*1.3,y+h)],c)
def B_(S,x,y,w,h,d,c):
    x0=x+d/2;y0=y+d/2;y1=y+h-d/2;cm=y0+(y1-y0)*.47;r1=(cm-y0)/2;r2=(y1-cm)/2
    S.rect(x,y,d,h,c); bowl(S,x0,y0,x+w*.93-d/2-r1,cm,d,c); bowl(S,x0,cm,x+w-d/2-r2,y1,d,c)
def I_(S,x,y,w,h,d,c): S.rect(x,y,d,h,c)
def T_(S,x,y,w,h,d,c): S.rect(x,y,w,d*.92,c); S.rect(x+w/2-d/2,y,d,h,c)

RX,RY,TH=200,112,16
def symbol(S,ring,text,node):
    rc,rcy=RX-TH/2,RY-TH/2; t0,g=-42,10.5
    pts=arc(0,0,rc,rcy,t0+g,t0-g+360,1200); a,b=pts[0],pts[-1]; n=arc(0,0,rc,rcy,t0,t0,1)[0]
    S.stroke(pts,TH,ring,f"M{f2(a)} A{rc},{rcy} 0 1 1 {f2(b)}")
    S.circle(n[0],n[1],TH*.95,node)
    h,w,d,gap=68,62,17,12; x=-(4*w+3*gap)/2
    for f in (A,D,E,X): f(S,x,-h/2,w,h,d,text); x+=w+gap
def wordmark(S,ring,text,node,rbit):
    symbol(S,ring,text,node); H,d,w=160,23,104; x=RX+20
    for f,ww in ((R_,w),(B_,w),(I_,d),(T_,w)): f(S,x,-H/2,ww,H,d,rbit); x+=ww+22
    return (-RX,-RY,x-22+RX,2*RY)

THEMES={"color-light":(BLUE,NAVY,CYAN,NAVY),"color-dark":("#3D8BFF","#FFFFFF",CYAN,"#FFFFFF"),
        "black":("#000000",)*4,"white":("#FFFFFF",)*4}
def pad(vb,p): x,y,w,h=vb; return (x-p,y-p,w+2*p,h+2*p)
