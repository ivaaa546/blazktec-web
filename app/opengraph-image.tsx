import { ImageResponse } from 'next/og';

export const alt = 'Solutecgy: sistemas web y automatización en Guatemala';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Imagen que se muestra al compartir el enlace en WhatsApp y redes.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          background: '#0A0A0A',
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', fontSize: 44, fontWeight: 700 }}>
          SOLUTEC<span style={{ color: '#FF6B00' }}>GY</span>
        </div>
        <div style={{ display: 'flex', fontSize: 72, lineHeight: 1.15, marginTop: 48 }}>
          Deja de perder horas en tareas que un sistema puede hacer
        </div>
        <div style={{ display: 'flex', fontSize: 34, color: '#FF6B00', marginTop: 48 }}>
          Cotización gratuita · Guatemala
        </div>
      </div>
    ),
    size
  );
}
