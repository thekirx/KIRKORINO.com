import { act } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CurrentYear } from './CurrentYear'

describe('CurrentYear', () => {
  afterEach(() => vi.useRealTimers())

  it('moves on from the build year without a hydration error', async () => {
    const container = document.createElement('div')
    container.innerHTML = renderToString(<CurrentYear />)
    expect(container.textContent).toBe(String(__BUILD_YEAR__))

    vi.useFakeTimers({ now: new Date(__BUILD_YEAR__ + 1, 5, 1), toFake: ['Date'] })
    const onRecoverableError = vi.fn()
    await act(async () => { hydrateRoot(container, <CurrentYear />, { onRecoverableError }) })

    expect(container.textContent).toBe(String(__BUILD_YEAR__ + 1))
    expect(onRecoverableError).not.toHaveBeenCalled()
  })
})
