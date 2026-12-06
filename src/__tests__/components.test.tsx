import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { SiteHeader } from '@/components/site/SiteHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

describe('Button', () => {
  it('renders an <a> when given href, a <button> otherwise', () => {
    render(<Button href="/order">ثبت سفارش</Button>)
    expect(screen.getByRole('link', { name: 'ثبت سفارش' }).getAttribute('href')).toBe('/order')
    render(<Button>ارسال</Button>)
    expect(screen.getByRole('button', { name: 'ارسال' }).getAttribute('type')).toBe('button')
  })
})

describe('Badge', () => {
  it.each(['neutral', 'success', 'warning', 'danger'] as const)('%s badge renders its text and an icon', (tone) => {
    const { container } = render(<Badge tone={tone}>وضعیت</Badge>)
    expect(container.textContent).toBe('وضعیت')
    expect(container.querySelector('svg')).not.toBeNull()
  })
})

describe('SiteHeader menu', () => {
  it('toggles aria-expanded and closes on Escape and on link click, returning focus', () => {
    render(<SiteHeader logoSrc="/logo.svg" links={[{ label: 'راهنماها', href: '#guides' }]} ctaLabel="ثبت سفارش" />)
    const button = screen.getByRole('button', { name: 'منو' })
    const panel = document.getElementById(button.getAttribute('aria-controls')!)!
    expect(button.getAttribute('aria-expanded')).toBe('false')
    expect(panel.hidden).toBe(true)

    fireEvent.click(button)
    expect(button.getAttribute('aria-expanded')).toBe('true')
    expect(panel.hidden).toBe(false)

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(button.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(button)

    fireEvent.click(button)
    fireEvent.click(panel.querySelector('a')!)
    expect(button.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(button)
    expect(screen.getByRole('link', { name: 'ثبت سفارش' })).toBeTruthy()
  })
})
