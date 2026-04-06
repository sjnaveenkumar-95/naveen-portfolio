import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import App from './App'

describe('App', () => {
  it('renders the core portfolio content from the selected resume', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /naveen kumar/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /^10 years$/i, level: 3 }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        name: /altimetrik \(client: samsung\)/i,
        level: 3,
      }),
    ).toBeInTheDocument()
    expect(screen.getAllByText(/trimble transportation/i).length).toBeGreaterThan(0)
    expect(
      screen.getAllByText(/altimetrik \(client: samsung\)/i).length,
    ).toBeGreaterThan(0)
    expect(
      screen.getByRole('link', { name: /sjnaveenkumar@gmail.com/i }),
    ).toBeInTheDocument()
  })

  it('renders the full portfolio section structure and stable calls to action', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: /senior engineering range with shipping discipline/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        name: /built for teams that need both implementation depth and delivery momentum/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        name: /from native android foundations to staff-level platform ownership/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        name: /signals that stand out beyond a standard resume/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        name: /an engineering profile with a publication trail/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        name: /ready for high-ownership product and platform work/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /download resume/i }),
    ).toHaveAttribute('href', '/Naveen-Kumar-Resume.pdf')
    expect(
      screen.getByRole('link', { name: /download resume/i }),
    ).toHaveAttribute('download')
    expect(
      screen.getByRole('link', { name: /open medium profile/i }),
    ).toHaveAttribute('href', 'https://medium.com/@sjnaveenkumar')
  })
})
