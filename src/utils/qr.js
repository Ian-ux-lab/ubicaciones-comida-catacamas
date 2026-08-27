import QRCode from 'qrcode';

/**
 * Genera un código QR dentro de un elemento Canvas
 * @param {HTMLCanvasElement} canvasElement
 * @param {string} text
 * @param {object} options
 */
export async function renderQRCode(canvasElement, text, options = {}) {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  
  const defaultOptions = {
    width: options.width || 280,
    margin: 2,
    color: {
      dark: isDark ? '#F8FAFC' : '#0F172A',
      light: isDark ? '#1E293B' : '#FFFFFF'
    },
    errorCorrectionLevel: 'H'
  };

  const finalOptions = { ...defaultOptions, ...options };

  try {
    await QRCode.toCanvas(canvasElement, text, finalOptions);
    return true;
  } catch (err) {
    console.error('Error generando código QR:', err);
    return false;
  }
}

/**
 * Genera URL Data para descargar o compartir
 */
export async function getQRCodeDataURL(text, options = {}) {
  try {
    return await QRCode.toDataURL(text, {
      width: 500,
      margin: 2,
      errorCorrectionLevel: 'H',
      ...options
    });
  } catch (err) {
    console.error('Error generando DataURL del QR:', err);
    return null;
  }
}
