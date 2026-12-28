"""Ícono de pestaña de VIBRA (28-12). Dos variantes en pixel art 16x16: a = V con pulso, b = V con hoja y gota (Una Salud).
Salida: <v>/favicon.svg, favicon-32.png, apple-touch-icon.png (180), icon-192.png, icon-512.png, y muestra.png."""
from PIL import Image, ImageDraw
import os
BG='#141923'; OR='#f0a03a'; OS='#8a4f12'; VE='#5fd38a'; AZ='#4fb7e8'; HO='#7ad06b'
def base():
    g=[[None]*16 for _ in range(16)]
    return g
def V(g,top=1,bot=10):
    # V de trazo 3: los brazos bajan un pixel hacia el centro cada 2 filas
    n=bot-top
    for r in range(top,bot+1):
        k=round((r-top)*5/n)
        for c in (1+k,2+k,3+k, 12-k,13-k,14-k): g[r][c]=OR
    # sombra de 1 pixel abajo, como el título de la portada
    for r in range(15,0,-1):
        for c in range(16):
            if g[r-1][c]==OR and g[r][c] is None: g[r][c]=OS
def linea(g,pts,col):
    for (c0,r0),(c1,r1) in zip(pts,pts[1:]):
        n=max(abs(c1-c0),abs(r1-r0)) or 1
        for t in range(n+1):
            c=round(c0+(c1-c0)*t/n);r=round(r0+(r1-r0)*t/n)
            if 0<=r<16 and 0<=c<16: g[r][c]=col
def variante_a():
    g=base();V(g,1,8)
    linea(g,[(0,13),(3,13),(4,12),(5,13),(6,13),(7,11),(8,15),(9,13),(15,13)],VE)
    return g
def variante_b():
    g=base();V(g,1,9)
    for c0,col in ((2,HO),(7,OR),(12,AZ)):
        for r in (12,13):
            for c in (c0,c0+1): g[r][c]=col
    return g
def png(g,size,rad=True):
    s=size/16;im=Image.new('RGBA',(size,size),(0,0,0,0));d=ImageDraw.Draw(im)
    d.rounded_rectangle([0,0,size-1,size-1],radius=int(size*0.18) if rad else 0,fill=BG)
    for r in range(16):
        for c in range(16):
            if g[r][c]: d.rectangle([int(c*s),int(r*s),int((c+1)*s)-1,int((r+1)*s)-1],fill=g[r][c])
    return im
def svg(g):
    o='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect width="16" height="16" rx="3" fill="%s"/>'%BG
    for r in range(16):
        for c in range(16):
            if g[r][c]: o+='<rect x="%d" y="%d" width="1" height="1" fill="%s"/>'%(c,r,g[r][c])
    return o+'</svg>'
M=[]
for k,f in (('a',variante_a),('b',variante_b)):
    g=f();os.makedirs(k,exist_ok=True)
    open(k+'/favicon.svg','w').write(svg(g))
    png(g,32).save(k+'/favicon-32.png');png(g,180,False).save(k+'/apple-touch-icon.png');png(g,192).save(k+'/icon-192.png');png(g,512).save(k+'/icon-512.png')
    M.append(png(g,160))
# muestra: las dos en grande y en tamaño de pestaña sobre fondo claro
mu=Image.new('RGBA',(460,230),'#e9eaee');
for i,im in enumerate(M):
    mu.paste(im,(30+i*230,20),im)
    t=png((variante_a,variante_b)[i](),32);mu.paste(t,(94+i*230,190),t)
mu.save('muestra.png');print('ok')
