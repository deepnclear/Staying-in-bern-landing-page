import { render, screen } from '@testing-library/react'
import { Footer } from '@/components/footer'
import { describe, it, expect, vi } from 'vitest'

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}))

describe('Footer', () => {
  it('renders the site name and tagline', () => {
    render(<Footer />)
    expect(screen.getByText('Staying in Bern')).toBeInTheDocument()
    expect(screen.getByText('footer.tagline')).toBeInTheDocument()
  })

  it('renders all social media links', () => {
    render(<Footer />)

    const instagramLink = screen.getByLabelText('footer.socialLabels.instagram')
    const facebookLink = screen.getByLabelText('footer.socialLabels.facebook')
    const meetupLink = screen.getByLabelText('footer.socialLabels.meetup')
    const linkedinLink = screen.getByLabelText('footer.socialLabels.linkedin')

    expect(instagramLink).toHaveAttribute('href', 'https://www.instagram.com/stayinginbern/')
    expect(facebookLink).toHaveAttribute('href', 'https://www.facebook.com/people/Staying-in-Bern/61579405777769/')
    expect(meetupLink).toHaveAttribute('href', 'https://www.meetup.com/meetup-bern/events/jvqxstyhcnbdc/')
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/company/connect-bern-staying-in-bern/about/')
  })

  it('social media links open in new tab with security attributes', () => {
    render(<Footer />)

    const socialLinks = screen.getAllByRole('link', { name: /footer.socialLabels/i })

    socialLinks.forEach(link => {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    })
  })

  it('renders contact information section', () => {
    render(<Footer />)

    expect(screen.getByText('footer.getInTouch')).toBeInTheDocument()
    expect(screen.getByText('hello@stayinginbern.ch')).toBeInTheDocument()
    expect(screen.getByText('+41 31 123 4567')).toBeInTheDocument()
    expect(screen.getByText('Bern, Switzerland')).toBeInTheDocument()
  })

  it('renders footer navigation links', () => {
    render(<Footer />)

    const privacyLink = screen.getByRole('link', { name: 'footer.links.privacyPolicy' })
    const termsLink = screen.getByRole('link', { name: 'footer.links.termsOfService' })
    const cookiesLink = screen.getByRole('link', { name: 'footer.links.cookiePolicy' })

    expect(privacyLink).toHaveAttribute('href', '/privacy')
    expect(termsLink).toHaveAttribute('href', '/terms')
    expect(cookiesLink).toHaveAttribute('href', '/cookies')
  })

  it('renders copyright notice with current year', () => {
    render(<Footer />)
    expect(screen.getByText(/© 2025 Staying in Bern/)).toBeInTheDocument()
  })

  it('renders developer credit link', () => {
    render(<Footer />)
    const developerLink = screen.getByRole('link', { name: /deepnclear/i })

    expect(developerLink).toHaveAttribute('href', 'https://github.com/deepnclear')
    expect(developerLink).toHaveAttribute('target', '_blank')
    expect(developerLink).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('has proper semantic structure with footer element', () => {
    const { container } = render(<Footer />)
    const footer = container.querySelector('footer')
    expect(footer).toBeInTheDocument()
    expect(footer).toHaveAttribute('id', 'contact')
  })

  it('footer navigation links meet minimum touch target size (WCAG 2.5.5)', () => {
    render(<Footer />)
    const footerLinks = screen.getAllByRole('link', { name: /footer.links/i })

    footerLinks.forEach(link => {
      expect(link).toHaveClass('min-h-[44px]')
    })
  })

  it('social media links have proper focus styles', () => {
    render(<Footer />)
    const socialLinks = screen.getAllByRole('link', { name: /footer.socialLabels/i })

    socialLinks.forEach(link => {
      expect(link).toHaveClass('focus-visible:ring-2')
      expect(link).toHaveClass('focus-visible:ring-primary')
    })
  })

  it('renders all required icons', () => {
    const { container } = render(<Footer />)

    // Check for Lucide icon classes/elements
    const icons = container.querySelectorAll('svg')
    expect(icons.length).toBeGreaterThan(0)
  })

  it('has responsive grid layout', () => {
    const { container } = render(<Footer />)
    const gridContainer = container.querySelector('.grid.lg\\:grid-cols-5')
    expect(gridContainer).toBeInTheDocument()
  })

  it('displays "Made with love" message', () => {
    render(<Footer />)
    expect(screen.getByText(/footer.madeWith/)).toBeInTheDocument()
    expect(screen.getByText(/footer.inSwitzerland/)).toBeInTheDocument()
  })

  it('applies proper background and text colors', () => {
    const { container } = render(<Footer />)
    const footer = container.querySelector('footer')

    expect(footer).toHaveClass('bg-foreground')
    expect(footer).toHaveClass('text-white')
  })

  it('developer credit has proper touch target size', () => {
    render(<Footer />)
    const developerLink = screen.getByRole('link', { name: /deepnclear/i })

    expect(developerLink).toHaveClass('min-h-[44px]')
  })
})
