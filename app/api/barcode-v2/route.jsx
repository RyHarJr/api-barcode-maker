import { ImageResponse } from 'next/og';
import QRCode from 'qrcode';
import fs from 'fs';
import path from 'path';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const assetId = searchParams.get('assetId') || 'T-00012345';

    // Generate QR Code as data URL
    // We use errorCorrectionLevel 'H' so the logo in the middle doesn't break the QR
    const qrCodeDataUrl = await QRCode.toDataURL(assetId, {
      errorCorrectionLevel: 'H',
      margin: 1,
      color: {
        dark: '#0f172a', // Dark blue/black for QR Code
        light: '#ffffff'
      }
    });

    // Read Logo
    const logoPath = path.join(process.cwd(), 'public', 'andritz-logo.png');
    let logoBase64 = '';
    try {
      const logoBuffer = fs.readFileSync(logoPath);
      logoBase64 = `data:image/png;base64,${logoBuffer.toString('base64')}`;
    } catch (e) {
      console.error('Logo not found, proceeding without it');
    }

    return new ImageResponse(
      (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '700px',
            height: '840px',
            backgroundColor: '#ffffff',
            fontFamily: 'sans-serif',
            border: '8px solid #1d4ed8',
            borderRadius: '48px',
            overflow: 'hidden',
          }}
        >
          {/* Top/Center: QR Code */}
          <div 
            style={{ 
              display: 'flex', 
              position: 'relative', 
              width: '700px', 
              height: '680px', 
              alignItems: 'center', 
              justifyContent: 'center',
              backgroundColor: '#ffffff'
            }}
          >
            <img src={qrCodeDataUrl} width={560} height={560} style={{ borderRadius: '16px' }} />
            
            {/* Center Logo Overlay */}
            <div 
              style={{ 
                display: 'flex', 
                position: 'absolute', 
                top: 270, 
                left: 280, 
                width: 140, 
                height: 140, 
                backgroundColor: 'white', 
                alignItems: 'center', 
                justifyContent: 'center',
                borderRadius: 24
              }}
            >
              {logoBase64 ? (
                <img src={logoBase64} height={80} style={{ objectFit: 'contain' }} />
              ) : (
                <div style={{ color: '#1d4ed8', fontWeight: 'bold', fontSize: 64 }}>A</div>
              )}
            </div>
          </div>

          {/* Footer Bar */}
          <div
            style={{
              display: 'flex',
              backgroundColor: '#1d4ed8',
              width: '100%',
              height: '160px',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
             <div style={{ 
               display: 'flex', 
               alignItems: 'center', 
               justifyContent: 'center', 
               backgroundColor: 'white', 
               color: '#1d4ed8', 
               width: 64, 
               height: 64, 
               fontWeight: 900, 
               fontSize: 48,
               borderRadius: 12, 
               marginRight: 24 
             }}>
               A
             </div>
             <div style={{ fontSize: 64, fontWeight: 900, color: 'white', letterSpacing: '-2px' }}>
               ANDRITZ
             </div>
          </div>
        </div>
      ),
      {
        width: 700,
        height: 840,
      }
    );
  } catch (error) {
    return new Response(`Failed to generate image: ${error.message}`, {
      status: 500,
    });
  }
}
