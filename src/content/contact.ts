export const email = 'kirkorino@gmail.com'
export const phoneDisplay = '0931 058 8704'
export const phoneHref = 'tel:+639310588704'
export const textHref = 'sms:+639310588704'

const subject = 'Project inquiry for Kirk Orino'
const body = [
  'Hi Kirk,',
  '',
  'What my business does:',
  'What I need:',
  'When I need it:',
  '',
].join('\r\n')

export const inquiryHref = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
