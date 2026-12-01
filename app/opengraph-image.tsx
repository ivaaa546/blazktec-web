import { ImageResponse } from 'next/og';

export const alt = 'Solutecgy: soluciones para optimizar el trabajo y generar resultados';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#0A0A0A', color: '#FFFFFF' }}>
        <div style={{ display: 'flex', fontSize: 44, color: '#FF6B00' }}>SOLUTECGY</div>
        <div style={{ display: 'flex', fontSize: 72, marginTop: 32, lineHeight: 1.15 }}>
          Optimiza el trabajo de tu empresa y genera resultados
        </div>
        <div style={{ display: 'flex', fontSize: 32, marginTop: 40, color: '#B3B3B3' }}>
          Sistemas web · Automatización · Sitios web
        </div>
      </div>
    ),
    size
  );
}
