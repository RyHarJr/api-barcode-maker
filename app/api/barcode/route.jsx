import { ImageResponse } from 'next/og';
import QRCode from 'qrcode';
import fs from 'fs';
import path from 'path';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const assetId = searchParams.get('assetId') || 'T-00012345';
    const toolName = searchParams.get('toolName') || 'TORQUE WRENCH';
    const dateCreated = searchParams.get('dateCreated') || '2024-05-15';
    const site = searchParams.get('site') || 'ENGINEERED FOR PERFORMANCE';

    // Generate QR Code as data URL
    const qrCodeDataUrl = await QRCode.toDataURL(assetId, {
      errorCorrectionLevel: 'H',
      margin: 1,
      color: {
        dark: '#0f172a',
        light: '#ffffff'
      }
    });

    // Read Logo
    const logoPath = path.join(process.cwd(), 'public', 'andritz-logo.png');
    const logoBuffer = fs.readFileSync(logoPath);
    const logoBase64 = `data:image/png;base64,${logoBuffer.toString('base64')}`;

    return new ImageResponse(
      (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            height: '100%',
            backgroundColor: '#f8fafc',
            padding: '48px',
            fontFamily: 'sans-serif',
            border: '4px solid #cbd5e1',
            borderRadius: '48px',
            justifyContent: 'space-between',
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '48px' }}>
            <img src={logoBase64} height={80} style={{ objectFit: 'contain', marginRight: '24px' }} />
            <div style={{ fontSize: '64px', fontWeight: 900, color: '#1d4ed8', letterSpacing: '-2px' }}>
              ANDRITZ
            </div>
          </div>

          {/* Body */}
          <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', flex: 1 }}>
            {/* Left Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', flex: 1 }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '28px', fontWeight: 600, color: '#475569', textTransform: 'uppercase', marginBottom: '8px' }}>Tool ID</span>
                <span style={{ fontSize: '48px', fontWeight: 'bold', color: '#0f172a' }}>{assetId}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '28px', fontWeight: 600, color: '#475569', textTransform: 'uppercase', marginBottom: '8px' }}>Tool Name</span>
                <span style={{ fontSize: '40px', fontWeight: 'bold', color: '#0f172a' }}>{toolName}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '28px', fontWeight: 600, color: '#475569', textTransform: 'uppercase', marginBottom: '8px' }}>Date in Service</span>
                <span style={{ fontSize: '40px', fontWeight: 'bold', color: '#0f172a' }}>{dateCreated}</span>
              </div>
            </div>

            {/* Right QR Code */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <img src={qrCodeDataUrl} width={360} height={360} style={{ borderRadius: '16px', border: '2px solid #cbd5e1' }} />
            </div>
          </div>

          {/* Footer Bar */}
          <div
            style={{
              display: 'flex',
              backgroundColor: '#1d4ed8',
              color: 'white',
              width: '100%',
              padding: '24px',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: '32px',
              fontWeight: 'bold',
              borderRadius: '16px',
              marginTop: '48px',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}
          >
            {site}
          </div>
        </div>
      ),
      {
        width: 960,
        height: 840,
      }
    );
  } catch (error) {
    return new Response(`Failed to generate image: ${error.message}`, {
      status: 500,
    });
  }
}
