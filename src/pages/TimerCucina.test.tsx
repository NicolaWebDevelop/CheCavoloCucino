import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import TimerCucina from './TimerCucina'

describe('TimerCucina', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('scala il tempo, può essere messo in pausa e azzerato', () => {
    render(<TimerCucina minutiIniziali={1} />)
    expect(screen.getByText('01:00')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Avvia/i }))
    act(() => vi.advanceTimersByTime(1000))
    expect(screen.getByText('00:59')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Pausa/i }))
    act(() => vi.advanceTimersByTime(4000))
    expect(screen.getByText('00:59')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Reset/i }))
    expect(screen.getByText('01:00')).toBeInTheDocument()
  })
})
