// Cloudinary serves uploads exactly as stored unless the URL asks for a
// transformation. Photos are saved as full-resolution JPEGs at quality 100
// (often several MB), so request a resized copy for display instead:
//   f_auto  - WebP/AVIF where the browser supports it, JPEG otherwise
//   q_auto  - Cloudinary picks a visually lossless quality
//   w_/h_   - sized for the slot it's shown in (2x for high-DPI screens)
// Progressive JPEG stays off: we never add fl_progressive.
const UPLOAD_PATH = '/image/upload/'

export const imageUrl = (url, { width, height, crop = 'limit' } = {}) => {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes(UPLOAD_PATH)) return url
  const transform = [
    'f_auto',
    'q_auto',
    width && `w_${width}`,
    height && `h_${height}`,
    (width || height) && `c_${crop}`,
    crop === 'fill' && 'g_auto',
  ].filter(Boolean).join(',')
  return url
    .replace(/^http:\/\//, 'https://')
    .replace(UPLOAD_PATH, `${UPLOAD_PATH}${transform}/`)
}

// Square avatar cropped to fill, `size` in CSS pixels.
export const avatarUrl = (url, size) => imageUrl(url, { width: size * 2, height: size * 2, crop: 'fill' })
