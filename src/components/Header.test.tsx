import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Header } from './Header'

describe('Header', () => {
  it('opens and closes the phone menu from its button', async () => {
    const user = userEvent.setup()
    render(<Header />)
    const button = screen.getByRole('button', { name: 'Menu' })
    const menu = document.getElementById('site-menu')!

    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveAttribute('aria-controls', 'site-menu')
    expect(menu).toHaveAttribute('data-open', 'false')

    await user.click(button)
    expect(screen.getByRole('button', { name: 'Close' })).toHaveAttribute('aria-expanded', 'true')
    expect(menu).toHaveAttribute('data-open', 'true')

    await user.keyboard('{Escape}')
    expect(menu).toHaveAttribute('data-open', 'false')
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveFocus()
  })

  it('closes the menu when a destination is chosen', async () => {
    const user = userEvent.setup()
    render(<Header />)
    await user.click(screen.getByRole('button', { name: 'Menu' }))
    const menu = document.getElementById('site-menu')!
    await user.click(menu.querySelector('a[href="#process"]')!)
    expect(menu).toHaveAttribute('data-open', 'false')
  })

  it('offers every section and the inquiry link in the menu', () => {
    render(<Header />)
    const hrefs = [...document.querySelectorAll('#site-menu a')].map((a) => a.getAttribute('href'))
    expect(hrefs.slice(0, 4)).toEqual(['#work', '#profile', '#process', '#contact'])
    expect(hrefs[4]).toMatch(/^mailto:kirkorino@gmail\.com/)
  })
})
