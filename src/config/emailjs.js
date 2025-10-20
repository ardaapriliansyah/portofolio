// EmailJS Configuration
// Dapatkan credentials dari: https://dashboard.emailjs.com/

export const EMAILJS_CONFIG = {
  // Service ID - Dari menu "Email Services"
  SERVICE_ID: 'service_8wdvxne',
  
  // Template ID - Dari menu "Email Templates"
  TEMPLATE_ID: 'template_yh6sot9',
  
  // Public Key - Dari menu "Account" > "General"
  PUBLIC_KEY: 'iNPpxbEKXDjAxdcDO'
}

// Contoh yang sudah diisi (GANTI DENGAN MILIK ANDA):
// export const EMAILJS_CONFIG = {
//   SERVICE_ID: 'service_abc123',
//   TEMPLATE_ID: 'template_xyz789',
//   PUBLIC_KEY: 'uJk9xAbCdEfGhIjKl'
// }

// Validasi konfigurasi
export const isConfigured = () => {
  return (
    EMAILJS_CONFIG.SERVICE_ID !== 'service_8wdvxne' &&
    EMAILJS_CONFIG.TEMPLATE_ID !== 'template_yh6sot9' &&
    EMAILJS_CONFIG.PUBLIC_KEY !== 'iNPpxbEKXDjAxdcDO'
  )
}