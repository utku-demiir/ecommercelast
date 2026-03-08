import md5 from 'js-md5'

/**
 * @param {string} email
 * @param {number} size
 * @returns {string}
 */
export function gravatarUrl(email, size = 80) {
  if (!email || typeof email !== 'string') return ''
  const hash = md5(email.trim().toLowerCase())
  return `https://www.gravatar.com/avatar/${hash}?d=mp&s=${size}`
}
