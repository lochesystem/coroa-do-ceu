"""Offline bake of six lit cumulus volumes. Python, NumPy, SciPy, Pillow."""
import numpy as np
from scipy.ndimage import zoom
from PIL import Image
rng=np.random.default_rng(1042)
W,H,D=384,192,64
z,y,x=np.ogrid[-1:1:D*1j,1:-1:H*1j,-2:2:W*1j]
atlas=Image.new('RGBA',(W*2,H*3))
for k in range(6):
    field=np.full((D,H,W),-2,dtype='f')
    top=rng.uniform(-.52,.52)
    for j in range(25):
        cx=rng.uniform(-1.45,1.45)
        q=np.exp(-((cx-top)**2)*1.8)
        r=.18+rng.uniform(.04,.35)*q+rng.random()*.09
        cy=-.45+rng.random()*.67*q
        cz=rng.uniform(-.3,.3)
        field=np.maximum(field,(r-np.sqrt((x-cx)**2+(y-cy)**2+(z-cz)**2)).astype('f'))
    field=np.maximum(field,(.45-np.sqrt(x*x*.094+((y+.44)*1.79)**2+z*z)).astype('f'))
    for n in [4,8,16,32,64]:
        noise=rng.normal(size=(n//2,n,2*n)).astype('f')
        field+=zoom(noise,(128/n,192/n,192/n),order=1)*(.21*(4/n)**.63)
    density=np.clip(field*4,0,1)*np.clip((.99-np.abs(x)*.5)*10,0,1)*np.clip((.98-np.abs(y))*9,0,1)*np.clip((.98-np.abs(z))*8,0,1)
    light=np.zeros_like(field)
    for i in range(1,H):
        light[:,i]=np.roll(light[:,i-1]+density[:,i-1],-1,axis=1)*.988
        light[:,i,-1]=0
    light=np.exp(-light*.055)
    t=np.exp(-np.cumsum(density*.235,axis=0))
    alpha=1-t[-1]
    power=((np.concatenate([np.ones_like(t[:1]),t[:-1]])-t)*light).sum(axis=0)/np.maximum(.0001,alpha)
    base=np.clip(power*1.08+.25*(y[0]+.3),0,1)
    col=np.stack([.56+.57*base,.65+.40*base,.81+.18*base,alpha],axis=-1)
    atlas.paste(Image.fromarray(np.uint8(np.clip(col,0,1)*255)),(k%2*W,k//2*H))
atlas.save('assets/bay/Cumulus.webp',quality=94,method=6)
