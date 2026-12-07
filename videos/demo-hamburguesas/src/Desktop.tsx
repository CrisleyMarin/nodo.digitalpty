import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// Demo de "Brasa & Bun" en formato computadora: 22 s, 1920x1080.
const C = {bg: '#1A0F0A', cream: '#FFF4E2', muted: '#D9C4A8', mustard: '#FFB320', ketchup: '#E8402B', navy: '#0F1B2D', amber: '#FFB547'};
const DISPLAY = '"Inter Display", Inter, "Liberation Sans", sans-serif';
const BODY = 'Inter, "Liberation Sans", sans-serif';
const S = (sec: number) => Math.round(sec * 30);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Pasos sincronizados con la grabación (segundos)
const steps = [
  {a: 0.3, b: 2.4, label: 'Portada animada', t: 'Así se ve una web', hl: 'que vende'},
  {a: 2.4, b: 5.5, label: 'Menú en rueda', t: 'Tu menú gira', hl: 'con el mouse o el dedo'},
  {a: 5.5, b: 10.0, label: 'Vista en grande + zoom', t: 'Cada hamburguesa en grande,', hl: 'con sus ingredientes'},
  {a: 10.0, b: 13.3, label: 'Arma tu burger', t: 'Tus clientes', hl: 'arman la suya'},
  {a: 13.3, b: 17.6, label: 'Carrito + WhatsApp', t: 'y te piden directo', hl: 'por WhatsApp'},
];
const ORDER = ['1× La Criolla — $9.95', '1× Burger a tu gusto — $11.00', 'Total: $24.92', 'Entrega en: Obarrio, Calle 50'];

export const Desktop: React.FC<{voice: boolean}> = ({voice}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;

  const BW = 1190, SH = Math.round((BW * 810) / 1440), BAR = 46, BH = SH + BAR;
  const BX = 650, BY = (1080 - BH) / 2;
  const winIn = spring({frame: f - 4, fps, config: {damping: 18, stiffness: 80}});
  const dim = interpolate(f, [S(17.5), S(18.0)], [0, 1], clamp);
  const leftIn = spring({frame: f, fps, config: {damping: 18}});

  const cur = steps.find((s) => t >= s.a && t < s.b);
  const curI = cur ? steps.indexOf(cur) : t >= 17.6 ? 5 : -1;
  const capP = cur ? interpolate(t, [cur.a, cur.a + 0.3, cur.b - 0.2, cur.b], [0, 1, 1, 0], clamp) : 0;

  const bub = spring({frame: f - S(16.1), fps, config: {damping: 14, stiffness: 120}});
  const bubOut = interpolate(f, [S(17.4), S(17.7)], [1, 0], clamp);

  const s3 = interpolate(f, [S(17.6), S(18.0), S(19.1), S(19.4)], [0, 1, 1, 0], clamp);
  const l1 = spring({frame: f - S(17.7), fps, config: {damping: 16}});
  const l2 = spring({frame: f - S(18.2), fps, config: {damping: 16}});
  const s4bg = interpolate(f, [S(19.2), S(19.55)], [0, 1], clamp);
  const s4a = spring({frame: f - S(19.35), fps, config: {damping: 15}});
  const s4b = spring({frame: f - S(19.9), fps, config: {damping: 15}});
  const s4c = spring({frame: f - S(20.4), fps, config: {damping: 15}});
  const endFade = interpolate(f, [S(21.6), S(22)], [1, 0], clamp);
  const leftOut = 1 - dim;

  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: BODY, color: C.cream, overflow: 'hidden'}}>
      {voice ? <Audio src={staticFile('voz.wav')} /> : null}
      <Audio src={staticFile('music.wav')} volume={voice ? 0.25 : 0.7} />

      <Img src={staticFile('bg.jpg')} style={{position: 'absolute', inset: -100, width: 2120, height: 1280, objectFit: 'cover', filter: 'blur(50px) saturate(1.3)', opacity: 0.45, transform: `scale(${1.05 + t * 0.004})`}} />
      <AbsoluteFill style={{background: 'radial-gradient(circle at 70% 40%, rgba(255,179,32,.16), transparent 55%), linear-gradient(90deg, rgba(26,15,10,.92) 0%, rgba(26,15,10,.6) 45%, rgba(26,15,10,.75) 100%)'}} />

      {/* columna izquierda: título, pasos y texto */}
      <div style={{position: 'absolute', left: 90, top: 96, width: 500, opacity: leftIn * leftOut, transform: `translateX(${(1 - leftIn) * -40}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Img src={staticFile('logo.png')} style={{width: 64, height: 64}} />
          <div style={{fontSize: 20, fontWeight: 800, letterSpacing: 5, color: C.mustard, lineHeight: '26px'}}>DISEÑO WEB<br />PARA RESTAURANTES</div>
        </div>
        <div style={{fontFamily: DISPLAY, fontSize: 58, fontWeight: 900, lineHeight: '64px', marginTop: 34}}>
          Menú interactivo
          <br />+ pedidos por
          <br />WhatsApp
        </div>
        <div style={{marginTop: 44, display: 'grid', gap: 12}}>
          {steps.map((s, i) => {
            const on = i === curI;
            const done = i < curI;
            const k = on ? spring({frame: f - S(s.a), fps, config: {damping: 14, stiffness: 150}}) : 0;
            return (
              <div key={s.label} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '12px 18px', borderRadius: 18, background: on ? `rgba(232,64,43,${0.9 * k})` : 'rgba(255,244,226,.05)', border: '1px solid rgba(255,244,226,.12)', transform: `scale(${1 + k * 0.04})`, transformOrigin: 'left center', opacity: done ? 0.55 : 1}}>
                <div style={{width: 38, height: 38, borderRadius: 19, display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 19, background: on ? C.cream : done ? C.mustard : 'rgba(255,244,226,.12)', color: on || done ? C.bg : C.cream}}>{done ? '✓' : i + 1}</div>
                <div style={{fontSize: 25, fontWeight: 700}}>{s.label}</div>
              </div>
            );
          })}
        </div>
        <div style={{marginTop: 40, minHeight: 130, fontFamily: DISPLAY, fontSize: 44, fontWeight: 900, lineHeight: '54px', opacity: capP, transform: `translateY(${(1 - capP) * 16}px)`}}>
          {cur ? (
            <>
              {cur.t} <span style={{color: C.mustard}}>{cur.hl}</span>
            </>
          ) : null}
        </div>
      </div>

      {/* ventana del navegador con la grabación real */}
      <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, borderRadius: 22, overflow: 'hidden', background: '#0b0705', boxShadow: '0 50px 120px rgba(0,0,0,.65), 0 0 0 2px rgba(255,244,226,.1)', transform: `translateY(${(1 - winIn) * 120}px) scale(${(0.94 + winIn * 0.06) * (1 - dim * 0.05)})`, opacity: interpolate(winIn, [0, 0.4], [0, 1], clamp) * (1 - dim * 0.85), filter: `blur(${dim * 8}px)`}}>
        <div style={{height: BAR, background: '#2a1c14', display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px'}}>
          {['#ff6159', '#ffbd2e', '#28c941'].map((c) => <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />)}
          <div style={{marginLeft: 22, width: 460, height: 28, borderRadius: 14, background: 'rgba(255,244,226,.1)', fontSize: 16, color: C.muted, display: 'flex', alignItems: 'center', paddingLeft: 16}}>🔒 brasaybun.com</div>
        </div>
        <OffthreadVideo src={staticFile('screen-desktop.mp4')} muted style={{width: BW, height: SH, display: 'block'}} />

        {/* notificación de WhatsApp con el pedido */}
        <div style={{position: 'absolute', right: 26, bottom: 26, width: 470, opacity: bub * bubOut, transform: `translateY(${(1 - bub) * 60}px) scale(${0.9 + bub * 0.1})`, transformOrigin: 'bottom right'}}>
          <div style={{borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,.6)'}}>
            <div style={{background: '#128C4B', color: '#fff', fontSize: 24, fontWeight: 800, padding: '14px 22px', display: 'flex', alignItems: 'center', gap: 12}}>
              <div style={{width: 36, height: 36, borderRadius: 18, background: C.mustard, color: C.bg, display: 'grid', placeItems: 'center', fontSize: 14, fontWeight: 900}}>B&amp;B</div>
              WhatsApp · Brasa &amp; Bun
            </div>
            <div style={{background: '#ECE5DD', padding: '18px 18px 20px'}}>
              <div style={{background: '#D9FDD3', borderRadius: 16, padding: '14px 18px', color: '#14211a', fontSize: 21, lineHeight: '31px', marginLeft: 30}}>
                <b>¡Hola! Quiero hacer un pedido 🍔</b>
                {ORDER.map((l, i) => (
                  <div key={l} style={{opacity: interpolate(f, [S(16.3 + i * 0.18), S(16.5 + i * 0.18)], [0, 1], clamp), fontWeight: i === 2 ? 800 : 400}}>{l}</div>
                ))}
                <div style={{textAlign: 'right', fontSize: 15, color: '#5b6b60'}}>12:30 ✓✓</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* escena 3 */}
      <AbsoluteFill style={{background: C.bg, opacity: s3 * 0.88}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', opacity: s3, fontFamily: DISPLAY, fontWeight: 900, fontSize: 130, lineHeight: '140px'}}>
        <div style={{transform: `translateY(${(1 - l1) * 40}px)`, opacity: l1}}>Tú pones el sabor,</div>
        <div style={{transform: `translateY(${(1 - l2) * 40}px)`, opacity: l2, color: C.mustard}}>nosotros la web</div>
      </AbsoluteFill>

      {/* escena 4: tarjeta final */}
      <AbsoluteFill style={{background: C.navy, opacity: s4bg}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: endFade * s4bg}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 90}}>
          <Img src={staticFile('logo.png')} style={{width: 300, height: 300, opacity: s4a, transform: `scale(${0.7 + s4a * 0.3}) rotate(${(1 - s4a) * -20}deg)`}} />
          <div>
            <div style={{opacity: s4a, fontFamily: DISPLAY, fontSize: 130, fontWeight: 900, lineHeight: '136px', color: '#F5F7FA'}}>Empecemos hoy</div>
            <div style={{opacity: s4b, transform: `translateY(${(1 - s4b) * 24}px)`, marginTop: 22, fontSize: 40, color: '#C9D2DF'}}>Tu restaurante con una web que recibe pedidos</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 40, marginTop: 50, opacity: s4c, transform: `translateY(${(1 - s4c) * 24}px)`}}>
              <div style={{background: C.amber, color: C.navy, fontSize: 40, fontWeight: 800, padding: '24px 48px', borderRadius: 24}}>WhatsApp 6159-1475</div>
              <div style={{fontSize: 34, fontWeight: 800, letterSpacing: 6, color: '#F5F7FA'}}>NODO DIGITAL</div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
