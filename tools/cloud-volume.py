"""Bake density and lighting for two cloud shapes. Run from the repo root."""
import gzip
from pathlib import Path
import numpy as np
from scipy.ndimage import zoom
rng=np.random.default_rng(918)
z,y,x=np.ogrid[-1:1:80j,-1:1:48j,-1:1:80j]
fields=[]
for i in range(2):
    field=.65-np.sqrt(x*x+z*z+((y+.12)*.95)**2)
    for k in range(38):
        angle=rng.random()*np.pi*2
        radius=rng.uniform(.18,.76)
        size=rng.uniform(.14,.30)
        height=rng.uniform(-.29,.61-.74*radius)
        field=np.maximum(field,size-np.sqrt((x-radius*np.cos(angle))**2+(z-radius*np.sin(angle))**2+((y-height)*.66)**2))
    for n in [4,8,16,32,48]:
        field+=zoom(rng.normal(size=(n,n,n)),(80/n,48/n,80/n),order=1)*.17*(4/n)**.62
    density=np.clip(field*6,0,1)*np.clip((1-x*x-z*z-y*y)*4,0,1)*np.clip((y+.77)*8,0,1)
    beam=np.zeros((80,80))
    light=np.empty_like(density)
    for j in reversed(range(48)):
        light[:,j]=np.exp(-beam*.21)
        beam=np.roll(beam+density[:,j],(1,-(j%3==0)*1),axis=(0,1))
        beam[0,:]=0
        beam[:,-1]=0
    fields.append(np.stack([density,light],axis=-1))
raw=(np.concatenate(fields)*255).astype('uint8')
Path('assets/bay/Clouds3D.bin').write_bytes(gzip.compress(raw.tobytes(),mtime=0))
