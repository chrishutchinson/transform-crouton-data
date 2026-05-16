import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App.tsx'

describe('App', () => {
  it('renders the converter title', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /crouton to mealie converter/i }),
    ).toBeInTheDocument()
  })
})
