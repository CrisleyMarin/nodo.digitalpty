# Pista instrumental sencilla (acordes + bajo + batería suave), 20 s, generada localmente.
import numpy as np, wave
SR=44100; DUR=22.0; BPM=100; beat=60/BPM
t=np.arange(int(SR*DUR))/SR; out=np.zeros_like(t)
def note(f): return 440*2**((f-69)/12)
prog=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]]  # Cmaj7 Am7 Fmaj7 G7
bar=4*beat
for i in range(int(DUR/bar)+1):
    ch=prog[i%4]; s=i*bar
    for k in range(8):  # acordes en corcheas
        st=s+k*beat/2; n0=int(st*SR); n=int(0.5*beat*SR*1.6)
        if n0>=len(t): break
        tt=np.arange(min(n,len(t)-n0))/SR; env=np.exp(-tt*5)*(0.6 if k%2 else 1)
        for m in ch: out[n0:n0+len(tt)]+=0.05*env*(np.sin(2*np.pi*note(m)*tt)+0.3*np.sin(4*np.pi*note(m)*tt))
    for k in range(4):  # bajo
        st=s+k*beat; n0=int(st*SR); tt=np.arange(min(int(beat*SR),len(t)-n0))/SR
        if len(tt)<=0: continue
        out[n0:n0+len(tt)]+=0.18*np.exp(-tt*3)*np.sin(2*np.pi*note(ch[0]-24)*tt)
nb=int(DUR/beat)+1; rng=np.random.default_rng(1)
for k in range(nb):
    n0=int(k*beat*SR)
    if n0>=len(t): break
    tt=np.arange(min(int(0.3*SR),len(t)-n0))/SR
    out[n0:n0+len(tt)]+=0.35*np.exp(-tt*18)*np.sin(2*np.pi*(55+90*np.exp(-tt*30))*tt)  # bombo
    h0=int((k+0.5)*beat*SR); hl=min(int(0.05*SR),len(t)-h0)
    if hl>0: out[h0:h0+hl]+=0.05*rng.standard_normal(hl)*np.exp(-np.arange(hl)/SR*80)  # hi-hat
fade=np.ones_like(t); fade[:SR]=np.linspace(0,1,SR); fade[-2*SR:]=np.linspace(1,0,2*SR)
out=out*fade; out=out/np.max(np.abs(out))*0.8
w=wave.open('public/music.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
