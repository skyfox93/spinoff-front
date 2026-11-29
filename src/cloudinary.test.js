import { avatarUrl, imageUrl } from './cloudinary'

const base = 'http://res.cloudinary.com/demo/image/upload/v1700000000/uploads/photo/file/1/abc.jpg'

it('requests an auto-format, auto-quality, width-limited copy over https', () => {
  expect(imageUrl(base, { width: 1200 })).toBe(
    'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_1200,c_limit/v1700000000/uploads/photo/file/1/abc.jpg'
  )
})

it('never turns on progressive JPEG', () => {
  expect(imageUrl(base, { width: 1200 })).not.toMatch(/progressive/)
})

it('crops avatars to a 2x square', () => {
  expect(avatarUrl(base, 40)).toBe(
    'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_80,h_80,c_fill,g_auto/v1700000000/uploads/photo/file/1/abc.jpg'
  )
})

it('leaves non-Cloudinary and missing URLs alone', () => {
  expect(imageUrl('http://localhost:3000/images/fallback/default.png', { width: 100 }))
    .toBe('http://localhost:3000/images/fallback/default.png')
  expect(imageUrl(undefined)).toBeUndefined()
})
