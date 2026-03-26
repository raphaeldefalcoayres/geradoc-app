import { describe, it, expect } from 'vitest'
import { getEmailInitials, getNameInitials, getUserLabel, normalizeWhatsapp } from './user-display'

describe('getEmailInitials', () => {
  it('returns first and last character of local part', () => {
    expect(getEmailInitials('john.doe@example.com')).toBe('JE')
  })

  it('ignores punctuation', () => {
    expect(getEmailInitials('a..b--c@example.com')).toBe('AC')
  })

  it('handles single character local part', () => {
    expect(getEmailInitials('x@example.com')).toBe('XX')
  })
})

describe('getNameInitials', () => {
  it('returns initials from first and last name', () => {
    expect(getNameInitials('John Doe')).toBe('JD')
  })

  it('handles single word name', () => {
    expect(getNameInitials('Plato')).toBe('PP')
  })

  it('returns null for empty name', () => {
    expect(getNameInitials('   ')).toBe(null)
  })
})

describe('getUserLabel', () => {
  it('prefers full name when present', () => {
    expect(getUserLabel({ email: 'john@example.com', fullName: 'John Doe' })).toEqual({
      avatarText: 'JD',
      displayName: 'John Doe',
    })
  })

  it('falls back to email when full name missing', () => {
    expect(getUserLabel({ email: 'john@example.com', fullName: null })).toEqual({
      avatarText: 'JN',
      displayName: 'john@example.com',
    })
  })
})

describe('normalizeWhatsapp', () => {
  it('keeps only digits', () => {
    expect(normalizeWhatsapp('+55 (11) 91234-5678')).toBe('5511912345678')
  })
})

