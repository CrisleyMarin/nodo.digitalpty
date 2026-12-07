import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// Demo de la landing "Brasa & Bun" (ejemplo de Nodo Digital). 22 s, 1080x1920.
const C = {bg: '#1A0F0A', cream: '#FFF4E2', muted: '#D9C4A8', mustard: '#FFB320', ketchup: '#E8402B', wa: '#1FA855', navy: '#0F1B2D', amber: '#FFB547'};
const DISPLAY = '"Inter Display", Inter, "Liberation Sans", sans-serif';
const BODY = 'Inter, "Liberation Sans", sans-serif';
const S = (sec: number) => Math.round(sec * 30);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Subtítulos (segundos) sincronizados con la grabación de la página
const caps: {a: number; b: number; t: string; hl?: string}[] = [
  {a: 0.3, b: 2.5, t: 'Así se ve una web', hl: 'que vende'},
  {a: 2.6, b: 5.6, t: 'Tu menú gira', hl: 'con un dedo'},
  {a: 5.7, b: 9.9, t: 'Cada hamburguesa en grande,', hl: 'con sus ingredientes'},
  {a: 10.0, b: 13.0, t: 'Tus clientes', hl: 'arman la suya'},
  {a: 13.1, b: 17.6, t: 'y te piden directo', hl: 'por WhatsApp'},
];
// Etiqueta de la función que se está mostrando
const steps: {a: number; b: number; t: string}[] = [
  {a: 0.3, b: 2.5, t: 'Portada animada'},
  {a: 2.6, b: 5.6, t: 'Menú en rueda'},
  {a: 5.7, b: 9.9, t: 'Vista en grande + zoom'},
  {a: 10.0, b: 13.0, t: 'Arma tu burger'},
  {a: 13.1, b: 17.6, t: 'Carrito + WhatsApp'},
];
const ORDER = ['1× La Criolla — $9.95', '1× Burger a tu gusto — $11.00', 'Total: $24.92', 'Entrega en: Obarrio, Calle 50'];

export const Reel: React.FC<{voice: boolean}> = ({voice}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;

  // teléfono: pantalla grabada a 780x1560, mostrada a 0.8
  const SW = 624, SH = 1248, BZ = 14;
  const PW = SW + BZ * 2, PH = SH + BZ * 2;
  const phoneIn = spring({frame: f - 2, fps, config: {damping: 18, stiffness: 90}});
  const dim = interpolate(f, [S(17.5), S(18.0)], [0, 1], clamp);
  const tilt = interpolate(f, [0, S(17.6)], [-1.2, 1.2]);

  const cap = caps.find((c) => t >= c.a && t < c.b);
  const capP = cap ? interpolate(t, [cap.a, cap.a + 0.25, cap.b - 0.2, cap.b], [0, 1, 1, 0], clamp) : 0;
  const stp = steps.find((c) => t >= c.a && t < c.b);
  const stpI = stp ? steps.indexOf(stp) : -1;
  const stpP = stp ? spring({frame: f - S(stp.a), fps, config: {damping: 14, stiffness: 140}}) : 0;

  const bub = spring({frame: f - S(16.0), fps, config: {damping: 14, stiffness: 120}});
  const bubOut = interpolate(f, [S(17.4), S(17.7)], [1, 0], clamp);

  const s3 = interpolate(f, [S(17.6), S(18.0), S(19.1), S(19.4)], [0, 1, 1, 0], clamp);
  const l1 = spring({frame: f - S(17.7), fps, config: {damping: 16}});
  const l2 = spring({frame: f - S(18.3), fps, config: {damping: 16}});

  const s4bg = interpolate(f, [S(19.2), S(19.55)], [0, 1], clamp);
  const s4a = spring({frame: f - S(19.35), fps, config: {damping: 15}});
  const s4b = spring({frame: f - S(19.9), fps, config: {damping: 15}});
  const s4c = spring({frame: f - S(20.4), fps, config: {damping: 15}});
  const endFade = interpolate(f, [S(21.6), S(22)], [1, 0], clamp);

  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: BODY, overflow: 'hidden', color: C.cream}}>
      {voice ? <Audio src={staticFile('voz.wav')} /> : null}
      <Audio src={staticFile('music.wav')} volume={voice ? 0.25 : 0.7} />

      {/* fondo: foto difuminada + degradado cálido */}
      <Img src={staticFile('bg-blur.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', opacity: 0.45, transform: `scale(${1.05 + t * 0.004})`}} />
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 30%, rgba(255,179,32,.18), transparent 55%), linear-gradient(180deg, rgba(26,15,10,.55), rgba(26,15,10,.92))'}} />

      {/* sello y título superior */}
      <div style={{position: 'absolute', top: 70, left: 0, width: 1080, textAlign: 'center', opacity: interpolate(f, [0, 14, S(17.5), S(17.9)], [0, 1, 1, 0], clamp)}}>
        <div style={{fontSize: 26, fontWeight: 800, letterSpacing: 6, color: C.mustard}}>DISEÑO WEB PARA RESTAURANTES</div>
        <div style={{fontFamily: DISPLAY, fontSize: 60, fontWeight: 900, lineHeight: '68px', marginTop: 14}}>
          Menú interactivo
          <br />+ pedidos por WhatsApp
        </div>
      </div>
      <Img src={staticFile('logo.png')} style={{position: 'absolute', top: 52, left: 52, width: 84, height: 84, opacity: interpolate(f, [4, 16, S(17.5), S(17.9)], [0, 1, 1, 0], clamp)}} />

      {/* teléfono con la grabación real de la página */}
      <div
        style={{
          position: 'absolute', left: (1080 - PW) / 2, top: 300, width: PW, height: PH, borderRadius: 64, background: '#0b0705',
          boxShadow: '0 50px 110px rgba(0,0,0,.6), 0 0 0 3px rgba(255,244,226,.12)',
          transform: `translateY(${(1 - phoneIn) * 300}px) rotate(${tilt * (1 - dim)}deg) scale(${1 - dim * 0.06})`,
          opacity: interpolate(phoneIn, [0, 0.4], [0, 1], clamp) * (1 - dim * 0.8), filter: dim > 0 ? `blur(${dim * 8}px)` : undefined,
        }}
      >
        <div style={{position: 'absolute', left: BZ, top: BZ, width: SW, height: SH, borderRadius: 50, overflow: 'hidden', background: C.bg}}>
          <OffthreadVideo src={staticFile('screen.mp4')} muted style={{width: SW, height: SH}} />
        </div>
        <div style={{position: 'absolute', top: BZ + 14, left: '50%', marginLeft: -60, width: 120, height: 32, borderRadius: 20, background: '#000'}} />

        {/* burbuja de WhatsApp con el pedido */}
        <div style={{position: 'absolute', left: 34, right: 34, bottom: 120, opacity: bub * bubOut, transform: `translateY(${(1 - bub) * 80}px) scale(${0.9 + bub * 0.1})`}}>
          <div style={{borderRadius: 30, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,.55)'}}>
            <div style={{background: '#128C4B', color: '#fff', fontSize: 30, fontWeight: 800, padding: '18px 26px', display: 'flex', alignItems: 'center', gap: 14}}>
              <div style={{width: 44, height: 44, borderRadius: 22, background: C.mustard, color: C.bg, display: 'grid', placeItems: 'center', fontSize: 18, fontWeight: 900}}>B&amp;B</div>
              Brasa &amp; Bun
            </div>
            <div style={{background: '#ECE5DD', padding: '22px 22px 26px'}}>
              <div style={{background: '#D9FDD3', borderRadius: 20, padding: '18px 22px', color: '#14211a', fontSize: 25, lineHeight: '36px', marginLeft: 40}}>
                <b>¡Hola! Quiero hacer un pedido 🍔</b>
                {ORDER.map((l, i) => (
                  <div key={l} style={{opacity: interpolate(f, [S(16.2 + i * 0.18), S(16.4 + i * 0.18)], [0, 1], clamp), fontWeight: i === 2 ? 800 : 400}}>{l}</div>
                ))}
                <div style={{textAlign: 'right', fontSize: 18, color: '#5b6b60'}}>12:30 ✓✓</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* etiqueta de función */}
      {stp ? (
        <div style={{position: 'absolute', top: 268, left: 0, width: 1080, display: 'flex', justifyContent: 'center', zIndex: 5}}>
          <div style={{background: C.ketchup, color: C.cream, fontSize: 28, fontWeight: 800, padding: '12px 26px', borderRadius: 999, boxShadow: '0 10px 30px rgba(0,0,0,.45)', transform: `scale(${0.6 + stpP * 0.4})`, opacity: stpP * capP}}>
            {stpI + 1}/5 · {stp.t}
          </div>
        </div>
      ) : null}

      {/* subtítulos */}
      {cap ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 1640, textAlign: 'center', fontFamily: DISPLAY, fontSize: 64, fontWeight: 900, lineHeight: '74px', opacity: capP, transform: `translateY(${(1 - capP) * 24}px)`, textShadow: '0 4px 20px rgba(0,0,0,.6)'}}>
          {cap.t} <span style={{color: C.mustard}}>{cap.hl}</span>
        </div>
      ) : null}

      {/* escena 3 */}
      <AbsoluteFill style={{background: C.bg, opacity: s3 * 0.9}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', opacity: s3, fontFamily: DISPLAY, fontWeight: 900}}>
        <div style={{transform: `translateY(${(1 - l1) * 40}px)`, opacity: l1, fontSize: 120, lineHeight: '128px'}}>
          Tú pones
          <br />
          el sabor
        </div>
        <div style={{transform: `translateY(${(1 - l2) * 40}px)`, opacity: l2, fontSize: 120, lineHeight: '128px', color: C.mustard, marginTop: 60}}>
          nosotros
          <br />
          la web
        </div>
      </AbsoluteFill>

      {/* escena 4: tarjeta final Nodo Digital */}
      <AbsoluteFill style={{background: C.navy, opacity: s4bg}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', opacity: endFade * s4bg}}>
        <Img src={staticFile('logo.png')} style={{width: 220, height: 220, marginBottom: 64, opacity: s4a, transform: `scale(${0.7 + s4a * 0.3})`}} />
        <div style={{opacity: s4a, transform: `scale(${0.9 + s4a * 0.1})`, fontFamily: DISPLAY, fontSize: 132, fontWeight: 900, lineHeight: '140px', color: '#F5F7FA'}}>
          Empecemos
          <br />
          hoy
        </div>
        <div style={{opacity: s4b, transform: `translateY(${(1 - s4b) * 30}px)`, marginTop: 50, fontSize: 42, color: '#C9D2DF', width: 820, lineHeight: '56px'}}>
          Tu restaurante con una web que recibe pedidos
        </div>
        <div style={{opacity: s4c, transform: `translateY(${(1 - s4c) * 30}px)`, marginTop: 64, background: C.amber, color: C.navy, fontSize: 42, fontWeight: 800, padding: '28px 56px', borderRadius: 28}}>
          Cotiza tu web sin costo
        </div>
        <div style={{opacity: s4c, marginTop: 64, fontSize: 36, fontWeight: 800, letterSpacing: 6, color: '#F5F7FA'}}>NODO DIGITAL</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
